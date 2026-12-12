#============ LETRERO PACENO FONT BUILDER ============#
#================ by: Megan Del Villar ================#

# this makes my font (Letrero Paceno) out of the letters in my specimen svg
# every letter is drawn a few times in the specimen, a little different each time,
# like the letters they cut by hand for the minibus signs. i call them "cuts":
# 6 cuts for capitals, 4 for numbers and 3 for everything else
#
# run it from the repo folder:  python3 tools/build_font.py fonts
# it makes fonts/letrero-paceno.woff2 and fonts/letrero-paceno-italic.woff2
# needs: pip install fonttools brotli

#import modules
import re    #to read the svg
import math  #for the italic angle
import sys   #to get the folder from the command

#fonttools is the library that actually makes the font file
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString

#================
#the characters in my specimen
#================

#in the same order as the boxes in the specimen (row by row, left to right)
CAPS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÜÑ'
NUMBERS = '0123456789'
LOWER = 'abcdefghijklmnopqrstuvwxyzáéíóúüñ'
SYMBOLS = '.,:;!¡?¿\'"‘’“”()[]-–/&#@+=%$*°ºª·«»€×_'
CHARS = CAPS + NUMBERS + LOWER + SYMBOLS

#only the shapes drawn at these sizes are letters
LETTER_SIZES = (0.105, 0.095)

#================
#reading the svg
#================

#turns 'x="10" y="20"' into {'x': '10', 'y': '20'}
def read_attributes(text):
    return dict(re.findall(r'([\w-]+)="([^"]*)"', text))

svg = open('fonts/letrero-paceno-specimen.svg').read()

#the dark boxes (#161616) behind each letter tell me where every character is
boxes = []
for rect in re.findall(r'<rect([^>]*)/?>', svg):
    a = read_attributes(rect)
    if a.get('fill') == '#161616':
        boxes.append({'x': float(a['x']), 'y': float(a['y']), 'w': float(a['width']), 'h': float(a['height'])})
boxes.sort(key=lambda b: (b['y'], b['x']))  #row by row, left to right

#if the counts don't match something is wrong with the svg, so it stops here
assert len(boxes) == len(CHARS), (len(boxes), len(CHARS))

#every letter is a <path> with a translate (where it is) and a scale (how big)
shapes = []
for path in re.findall(r'<path([^>]*)/?>', svg):
    a = read_attributes(path)
    m = re.match(r'translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)', a['transform'])
    shapes.append({'x': float(m.group(1)), 'y': float(m.group(2)), 'scale': float(m.group(3)), 'd': a['d']})

#================
#svg path -> points
#================

#a path is a list of commands: M = jump to a point, L = line to an exact point,
#l = line that counts from the last point, z = close the shape
#this turns it into lists of points, one list per shape
def path_to_points(d):
    result = []
    points = []
    x, y = 0.0, 0.0
    for cmd, args in re.findall(r'([MlLz])([^MlLz]*)', d):
        n = [float(v) for v in re.findall(r'-?\d+(?:\.\d+)?', args)]
        pairs = [(n[i], n[i + 1]) for i in range(0, len(n) - 1, 2)]  #the numbers come in x, y pairs
        if cmd == 'M':
            points = []  #the beginning of a new shape
            for x, y in pairs:
                points.append((x, y))
        elif cmd == 'L':
            for x, y in pairs:
                points.append((x, y))
        elif cmd == 'l':
            for dx, dy in pairs:
                x, y = x + dx, y + dy
                points.append((x, y))
        elif cmd == 'z':
            if len(points) > 2:  #a shape needs at least 3 points
                result.append(points)
            points = []
    return result

#the area of a shape (shoelace formula)
#i only use the sign: positive = the points go counterclockwise, negative = clockwise
def area(points):
    total = 0
    for i in range(len(points)):
        x1, y1 = points[i]
        x2, y2 = points[(i + 1) % len(points)]  #% so the last point connects back to the first
        total += x1 * y2 - x2 * y1
    return total / 2

#================
#the cuts of each letter
#================

#glyphs['A'] = a list with every cut of A, each cut = (its shapes, how wide it is)
glyphs = {}
for box, ch in zip(boxes, CHARS):
    #the shapes inside this character's box (+5 is a little extra room at the bottom)
    inside = []
    for s in shapes:
        in_x = box['x'] <= s['x'] <= box['x'] + box['w']
        in_y = box['y'] <= s['y'] <= box['y'] + box['h'] + 5
        if s['scale'] in LETTER_SIZES and in_x and in_y:
            inside.append(s)
    inside.sort(key=lambda s: s['x'])  #left to right = cut 1, cut 2, cut 3...

    cuts = []
    for s in inside:
        #svg y goes down and font y goes up, so y gets flipped
        letter = [[(px, -py) for px, py in points] for points in path_to_points(s['d'])]
        right_edge = max(px for points in letter for px, py in points)
        cuts.append((letter, round(right_edge + 20)))  #20 units of space after each letter, like in the specimen
    glyphs[ch] = cuts

#================
#mixing the cuts as you type (the "calt" feature)
#================

#each letter uses the next cut after the cut of the letter before it,
#so if you type AAA you get cut 1, cut 2 and cut 3, and they never look the same
#font features are written in their own little language (fea), so this writes it as text
def mixing_feature(names):
    lines = []

    #the letters grouped by how many cuts they have
    groups = {}
    for ch in glyphs:
        n = len(names[ch])
        if n not in groups:
            groups[n] = []
        groups[n].append(ch)
    most = max(groups)

    #@any1 = every cut 1, @any2 = every cut 2...
    for k in range(1, most + 1):
        cut_k = [names[ch][k - 1] for ch in glyphs if len(names[ch]) >= k]
        lines.append('@any%d = [%s];' % (k, ' '.join(cut_k)))

    #@n6_c1 = cut 1 of the letters with 6 cuts, @n6_c2 = their cut 2...
    for n, chs in groups.items():
        for k in range(1, n + 1):
            lines.append('@n%d_c%d = [%s];' % (n, k, ' '.join(names[ch][k - 1] for ch in chs)))

    #after any cut k, a cut 1 turns into a cut k + 1
    lines.append('feature calt {')
    for n in groups:
        for k in range(1, n):
            lines.append("  sub @any%d @n%d_c1' by @n%d_c%d;" % (k, n, n, k + 1))
    lines.append('} calt;')
    return '\n'.join(lines)

#================
#making the font file (normal or italic)
#================
def build(italic, out):
    #glyph names: cut 1 of A is uni0041, the other cuts are uni0041.c2, uni0041.c3...
    names = {}
    order = ['.notdef', 'space']  #every glyph in the font. .notdef is the box you see when a letter is missing
    cmap = {32: 'space'}          #which character uses which glyph (32 is the space)
    for ch, cuts in glyphs.items():
        base = 'uni%04X' % ord(ch)
        names[ch] = [base] + ['%s.c%d' % (base, k) for k in range(2, len(cuts) + 1)]
        order += names[ch]
        cmap[ord(ch)] = base
    cmap[0x2014] = names['–'][0]  #the long dash uses the short dash
    cmap[0x00A0] = 'space'        #a non breaking space looks like a normal space

    fb = FontBuilder(1000, isTTF=True)  #1000 = the size of the grid every letter is drawn on
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(cmap)

    #the italic is the same letters leaning 11 degrees
    skew = math.tan(math.radians(11)) if italic else 0

    #two empty glyphs first: the missing letter box and the space
    glyf = {'.notdef': TTGlyphPen(None).glyph(), 'space': TTGlyphPen(None).glyph()}
    widths = {'.notdef': 500, 'space': 250}

    lowest, highest = 0, 0  #the lowest and highest point of all the letters, for the line height
    for ch, cuts in glyphs.items():
        for name, (letter, width) in zip(names[ch], cuts):
            pen = TTGlyphPen(None)
            leaning = TransformPen(pen, (1, 0, skew, 1, 0, 0))  #leans the letter if it's italic, if not it changes nothing
            #truetype wants the outside shapes clockwise,
            #so if the biggest shape is counterclockwise i flip all of them
            biggest = max(letter, key=lambda points: abs(area(points)))
            flip = area(biggest) > 0
            for points in letter:
                if flip:
                    points = list(reversed(points))
                leaning.moveTo(points[0])
                for pt in points[1:]:
                    leaning.lineTo(pt)
                leaning.closePath()
            glyf[name] = pen.glyph()
            widths[name] = width
            ys = [py for points in letter for px, py in points]
            lowest = min(lowest, min(ys))
            highest = max(highest, max(ys))
    fb.setupGlyf(glyf)

    #how wide each letter is + where it starts (xMin = the left edge of the shape)
    metrics = {}
    for name in order:
        g = fb.font['glyf'][name]
        g.recalcBounds(fb.font['glyf'])
        metrics[name] = (widths[name], getattr(g, 'xMin', 0))  #empty glyphs don't have xMin, so 0
    fb.setupHorizontalMetrics(metrics)

    ascent = int(highest) + 20  #a little extra space above
    descent = int(lowest) - 20  #and below
    fb.setupHorizontalHeader(ascent=ascent, descent=descent)

    #the names that show up in the font menu
    family = 'Letrero Paceno'
    style = 'Italic' if italic else 'Regular'
    fb.setupNameTable({
        'familyName': family,
        'styleName': style,
        'uniqueFontIdentifier': family + ' ' + style,
        'fullName': family + ' ' + style,
        'psName': 'LetreroPaceno-' + style,
        'version': 'Version 1.000',
    })

    #more info the computer needs: heights, weight and if it's italic (0x01 = italic, 0x40 = regular)
    fb.setupOS2(sTypoAscender=ascent, sTypoDescender=descent, sTypoLineGap=0,
                usWinAscent=ascent, usWinDescent=-descent,
                sxHeight=500, sCapHeight=700, usWeightClass=400,
                fsSelection=0x01 if italic else 0x40)
    fb.setupPost(italicAngle=-11 if italic else 0)

    addOpenTypeFeaturesFromString(fb.font, mixing_feature(names))

    fb.font['head'].macStyle = 2 if italic else 0  #2 = italic, for macs
    fb.font.flavor = 'woff2'  #woff2 is the compressed font format for websites
    fb.save(out)
    print('saved', out, len(order), 'glyphs')

#================
#run it
#================
folder = sys.argv[1]
build(False, folder + '/letrero-paceno.woff2')        #normal
build(True, folder + '/letrero-paceno-italic.woff2')  #italic
