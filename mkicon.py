import zlib, struct, math
def make(size, name):
    rows = []
    mid = size / 2
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            t = y / size
            r = int(255 * (1 - t) + 138 * t)
            g = int(153 * (1 - t) + 43 * t)
            b = int(51 * (1 - t) + 226 * t)
            d = math.hypot(x - mid, y - mid)
            if d < size * 0.30:
                r, g, b = 255, 255, 255
            elif d < size * 0.34:
                r, g, b = 255, 215, 120
            row += bytes((r, g, b))
        rows.append(bytes(row))
    raw = b''.join(rows)
    def chunk(tag, data):
        body = struct.pack('>I', len(data)) + tag + data
        return body + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff)
    png = b'\x89PNG\r\n\x1a\n'
    png += chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0))
    png += chunk(b'IDAT', zlib.compress(raw))
    png += chunk(b'IEND', b'')
    open(name, 'wb').write(png)
make(192, 'icon-192.png')
make(512, 'icon-512.png')
print('icons ban gaye')
