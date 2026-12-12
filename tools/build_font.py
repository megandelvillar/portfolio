#============ LETRERO PACENO FONT BUILDER ============#
#================ by: Megan Del Villar ================#

# builds the Letrero Paceno web font out of the letter shapes in the specimen svg
# (the specimen draws every letter as a shape: 6 cuts per capital, 4 per number, 3 for the rest)
# "cuts" = versions of the same letter, like the letters they cut by hand for the minibus signs
# run it from the repo folder:  python3 tools/build_font.py fonts
# needs: pip install fonttools brotli

#import modules
import re, math, collections, sys  #re to read the svg, math for the italic angle, sys to get the folder
#fonttools is the library that actually makes the font file
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString

#================
#reading the specimen svg
#================
SVG = 'fonts/letrero-paceno-specimen.svg'  #the svg with all my letters
s = open(SVG).read()  #the whole svg as one long string
#turns 'x="10" y="20"' into {'x': '10', 'y': '20'}
def attrs(a): return dict(re.findall(r'([\w-]+)="([^"]*)"', a))
#the dark boxes behind each letter in the specimen tell me where every character is
boxes = [attrs(r) for r in re.findall(r'<rect([^>]*)/?>', s)]
boxes = [{k: float(b[k]) for k in ('x','y','width','height')} for b in boxes if b.get('fill') == '#161616']  #only the dark ones (#161616), as numbers
#every letter shape is a <path> with a translate (where it is) and a scale (how big)
items = []  #(x, y, scale, path) for every shape
for p in re.findall(r'<path([^>]*)/?>', s):
    a = attrs(p)
    m = re.match(r'translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)', a['transform'])  #pulling the numbers out of the transform
    items.append((float(m.group(1)), float(m.group(2)), float(m.group(3)), a['d']))

# boxes in reading order: by row (y) then x
boxes.sort(key=lambda b: (b['y'], b['x']))
#and the characters in that same order, so box 1 = A, box 2 = B...
caps = list('ABCDEFGHIJKLMNOPQRSTUVWXYZ') + list('ÁÉÍÓÚÜÑ')
nums = list('0123456789')
lower = list('abcdefghijklmnopqrstuvwxyz') + list('áéíóúüñ')
syms = list('.,:;!¡?¿\'"‘’“”()[') + list(']-–/&#@+=%$*°') + list('ºª·«»€×_')
chars = caps + nums + lower + syms
assert len(boxes) == len(chars), (len(boxes), len(chars))  #if the counts don't match something is wrong with the svg, so it stops

#================
#turning the svg paths into points
#================
#a path is a list of commands (M = move to, l = line to, z = close)
#this turns it into lists of points, one list per shape
def parse(d):
    # only M (absolute), l (relative) and z are used in this svg
    contours, cur, x, y = [], [], 0.0, 0.0
    for cmd, args in re.findall(r'([MlLz])([^MlLz]*)', d):
        nums_ = [float(v) for v in re.findall(r'-?\d+(?:\.\d+)?', args)]
        if cmd == 'M':  #jump to a point
            x, y = nums_[0], nums_[1]; cur = [(x, y)]
            for i in range(2, len(nums_), 2):
                x, y = nums_[i], nums_[i+1]; cur.append((x, y))
        elif cmd == 'l':  #line to a point, counting from the last one
            for i in range(0, len(nums_), 2):
                x += nums_[i]; y += nums_[i+1]; cur.append((x, y))
        elif cmd == 'L':  #line to an exact point
            for i in range(0, len(nums_), 2):
                x, y = nums_[i], nums_[i+1]; cur.append((x, y))
        elif cmd == 'z':  #close the shape, it's done
            if len(cur) > 2: contours.append(cur)
            cur = []
    return contours

#the area of a shape (shoelace formula). the sign says which way the points go:
#positive = counterclockwise, negative = clockwise
def area(c):
    return sum(c[i][0]*c[(i+1)%len(c)][1] - c[(i+1)%len(c)][0]*c[i][1] for i in range(len(c))) / 2

#================
#grouping the cuts of each letter
#================
# collect cuts per char: list of (contours in font units, advance)
glyphs = {}
for b, ch in zip(boxes, chars):
    #the shapes inside this character's box, only the ones drawn at the letter sizes (0.105 and 0.095)
    inside = [it for it in items if it[2] in (0.105, 0.095)
              and b['x'] <= it[0] <= b['x'] + b['width'] and b['y'] <= it[1] <= b['y'] + b['height'] + 5]
    inside.sort(key=lambda it: it[0])  #left to right = cut 1, cut 2, cut 3...
    cuts = []
    for k, it in enumerate(inside):
        # svg y goes down, font y goes up
        cons = [[(px, -py) for (px, py) in c] for c in parse(it[3])]
        cuts.append(cons)
    #advance = how much space a letter takes before the next one starts
    #(advs and pad aren't used in the end, the + 20 below replaced them)
    advs = []
    for k in range(len(inside) - 1):
        advs.append((inside[k+1][0] - inside[k][0]) / inside[k][2])
    xmaxs = [max(px for c in cons for px, _ in c) for cons in cuts]  #the right edge of each cut
    pad = sum(a - xm for a, xm in zip(advs, xmaxs)) / max(1, len(advs))  #the average space after each letter
    advs.append(xmaxs[-1] + pad)
    # the title in the specimen uses 20 units after the right edge of each letter
    glyphs[ch] = [(cons, round(xm + 20)) for cons, xm in zip(cuts, xmaxs)]

#================
#making the font file (normal or italic)
#================
def build(italic, out):
    UPM = 1000  #units per em, the size of the grid every letter is drawn on
    order = ['.notdef', 'space']  #every glyph in the font. .notdef is the box you see when a letter is missing
    cmap = {32: 'space'}  #which character uses which glyph (32 is the space)
    names = {}  #the glyph names of each character, one per cut
    for ch, cuts in glyphs.items():
        base = 'uni%04X' % ord(ch)  #like uni0041 for A
        names[ch] = [base] + ['%s.c%d' % (base, k+1) for k in range(1, len(cuts))]  #cut 1 gets the normal name, the others get .c2, .c3...
        order += names[ch]
        cmap[ord(ch)] = base
    # a few extra mappings so common typing still works
    extra = {0x2014: '–', 0x2019: '’', 0x00A0: None}  #(this one isn't used, the lines below do it by hand)
    fb = FontBuilder(UPM, isTTF=True)  #the empty font
    fb.setupGlyphOrder(order)
    cmap[0x2014] = names['–'][0]  #the long dash uses the short dash glyph
    cmap[0x00A0] = 'space'  #a non breaking space looks like a normal space
    fb.setupCharacterMap(cmap)
    skew = math.tan(math.radians(11)) if italic else 0  #the italic is the same letters leaning 11 degrees
    glyf, metrics = {}, {}
    #two empty glyphs: the missing letter box and the space
    pen = TTGlyphPen(None); glyf['.notdef'] = pen.glyph(); metrics['.notdef'] = (500, 0)
    pen = TTGlyphPen(None); glyf['space'] = pen.glyph(); metrics['space'] = (250, 0)
    ymin_all, ymax_all = 0, 0  #the lowest and highest point of all the letters, for the line height
    for ch, cuts in glyphs.items():
        for name, (cons, adv) in zip(names[ch], cuts):
            pen = TTGlyphPen(None)
            tp = TransformPen(pen, (1, 0, skew, 1, 0, 0))  #leans the letter if it's italic, if not it changes nothing
            # truetype wants the outside contours clockwise: flip all if the biggest one is ccw
            big = max(cons, key=lambda c: abs(area(c)))
            flip = area(big) > 0
            #drawing every shape point by point
            for c in cons:
                pts = list(reversed(c)) if flip else c
                tp.moveTo(pts[0])
                for pt in pts[1:]: tp.lineTo(pt)
                tp.closePath()
            g = pen.glyph()
            glyf[name] = g
            ys = [py for c in cons for _, py in c]
            ymin_all = min(ymin_all, min(ys)); ymax_all = max(ymax_all, max(ys))
            metrics[name] = (adv, 0)  #how wide the letter is
    fb.setupGlyf(glyf)
    # left side bearings come from the glyph bounds
    for name in order:
        g = fb.font['glyf'][name]
        g.recalcBounds(fb.font['glyf'])
        metrics[name] = (metrics[name][0], getattr(g, 'xMin', 0))
    fb.setupHorizontalMetrics(metrics)
    asc, desc = int(ymax_all) + 20, int(ymin_all) - 20  #a little extra space above and below
    fb.setupHorizontalHeader(ascent=asc, descent=desc)
    #the names that show up in the font menu
    fam = 'Letrero Paceno'
    style = 'Italic' if italic else 'Regular'
    fb.setupNameTable({'familyName': fam, 'styleName': style, 'uniqueFontIdentifier': fam + ' ' + style,
                       'fullName': fam + ' ' + style, 'psName': 'LetreroPaceno-' + style, 'version': 'Version 1.000'})
    #more info the computer needs: heights, weight and if it's italic
    fb.setupOS2(sTypoAscender=asc, sTypoDescender=desc, sTypoLineGap=0, usWinAscent=asc, usWinDescent=-desc,
                sxHeight=500, sCapHeight=700, fsSelection=(0x01 if italic else 0x40), usWeightClass=400)
    fb.setupPost(italicAngle=-11 if italic else 0)
    # calt: each letter uses the next cut after the cut of the letter before it, so they mix as you type
    by_n = collections.defaultdict(list)       # glyph sets grouped by how many cuts they have
    for ch in glyphs: by_n[len(names[ch])].append(ch)
    maxn = max(by_n)
    fea = []  #the code for the font feature, written as text and added at the end
    anycut = {k: [] for k in range(1, maxn + 1)}
    for ch in glyphs:
        for k, nm in enumerate(names[ch]): anycut[k+1].append(nm)
    for k, lst in anycut.items(): fea.append('@any%d = [%s];' % (k, ' '.join(lst)))
    for n, chs in by_n.items():
        for k in range(1, n + 1):
            fea.append('@n%d_c%d = [%s];' % (n, k, ' '.join(names[c][k-1] for c in chs)))
    fea.append('feature calt {')
    for n in by_n:
        for k in range(1, min(n, maxn + 1)):
            # previous glyph is cut k -> this one becomes cut k+1
            fea.append('  sub @any%d @n%d_c1\' by @n%d_c%d;' % (k, n, n, k + 1))
    fea.append('} calt;')
    addOpenTypeFeaturesFromString(fb.font, '\n'.join(fea))
    fb.font['head'].macStyle = 2 if italic else 0  #2 = italic, for macs
    fb.font.flavor = 'woff2'  #woff2 is the compressed font format for websites
    fb.save(out)
    print('saved', out, len(order), 'glyphs, ascent', asc, 'descent', desc)

#================
#run it
#================
build(False, sys.argv[1] + '/letrero-paceno.woff2')  #normal
build(True, sys.argv[1] + '/letrero-paceno-italic.woff2')  #italic
