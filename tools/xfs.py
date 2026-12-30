"""Minimal reader of MT Framework 3DS XFS files (version 0x0F) as used by MH3U (pop, supp, quest list...).
Header: 'XFS\\0', u16 15, u16 ?, u32 ?, u32 ?, u32 struct count n, u32 size of the struct table; n u32 offsets
(from 0x18) to struct defs: u32 hash, u32 property count, properties of 0x28 bytes (u32 name offset from 0x18,
u8 type, u8 attr (0x20 = array), u16 size). Data after the table: objects = u16 struct index * 2 + 1, u16 ?,
u32 byte size, then every property as u32 count + count values. Types: 1 class, 2 class reference (a nested object follows), 3 bool, 4 u8, 5 u16, 6 u32,
12 f32, 20 vec4."""
import struct

SIZE = {3: 1, 4: 1, 5: 2, 6: 4, 7: 8, 8: 1, 9: 2, 10: 4, 11: 8, 12: 4, 13: 8, 20: 16}
FMT = {3: 'B', 4: 'B', 5: 'H', 6: 'I', 7: 'Q', 8: 'b', 9: 'h', 10: 'i', 11: 'q', 12: 'f', 13: 'd'}


class XFS:
    def __init__(self, b):
        assert b[:4] == b'XFS\0'
        self.b = b
        n, tsz = struct.unpack_from('<II', b, 0x10)
        offs = struct.unpack_from('<%dI' % n, b, 0x18)
        self.defs = []
        for o in offs:
            p = 0x18 + o
            h, cnt = struct.unpack_from('<II', b, p)
            props = []
            for k in range(cnt):
                no, ty, at, sz = struct.unpack_from('<IBBH', b, p + 8 + 0x28 * k)
                e = b.index(b'\0', 0x18 + no)
                props.append((b[0x18 + no:e].decode(), ty, at, sz))
            self.defs.append((h, props))
        self.o = 0x18 + tsz

    def obj(self):
        b = self.b
        idx, _, size = struct.unpack_from('<HHI', b, self.o); self.o += 8
        si = idx >> 1
        props = self.defs[si][1]
        out = {'_cls': si}
        for name, ty, at, sz in props:
            cnt = struct.unpack_from('<I', b, self.o)[0]; self.o += 4
            vals = []
            for _ in range(cnt):
                if ty == 20:
                    vals.append(struct.unpack_from('<4f', b, self.o)); self.o += 16
                elif ty in FMT:
                    vals.append(struct.unpack_from('<' + FMT[ty], b, self.o)[0]); self.o += SIZE[ty]
                else:
                    vals.append(self.obj())
            out[name] = vals if (at & 0x20) or cnt != 1 else (vals[0] if vals else None)
        return out


def read(path):
    x = XFS(open(path, 'rb').read())
    return x.obj()
