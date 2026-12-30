"""What the progress flags of MH3U mean, from the game's own tables and code.

Story phases (check 0x5e0214): a phase is reached when every progress flag of its list is set; lists of u16 flags
ended by 0xFFFF, pointer tables 0xbffdb8 (village phases 0-48) and 0xbffe7c (port phases 49-71, indexed phase - 49).
So a progress flag that opens a phase means "that phase reached", whose key quests the shops already name.

Moga Woods unlock flags 0x302-0x31C: set on a quest's completion by 0x636778 (called first by the quest result
0x62a374): a chain of compares of the current quest id (+0x1E of the quest) each followed by a set (0x998e54) of
its flag. The chain uses only `sub r2, r1, #imm` / `subs r2, r2, #imm` / `cmp r1, #imm`, conditional branches, `mov r1, #imm`
/ `ldr r1, [pc, #imm]` and `b 0x998e54`: a small interpreter of those instructions walks it for every quest id."""
import struct
import rom

SETFLAG = 0x998e54


def phase_flags():
    out = {}
    for k in range(72):
        p = rom.u32(0xbffdb8 + 4 * k) if k < 49 else rom.u32(0xbffe7c + 4 * (k - 49))
        L = []
        while p and rom.u16(p) != 0xFFFF:
            L.append(rom.u16(p)); p += 2
        out[k] = L
    return out


def flag_phase():
    """progress flag -> the story phase it opens (the phase whose list holds it)."""
    return {f: k for k, L in phase_flags().items() for f in L}


def _imm(w):
    rot, v = (w >> 8) & 15, w & 0xFF
    r = rot * 2
    return ((v >> r) | (v << (32 - r))) & 0xFFFFFFFF if r else v


def _run(start, q, limit=400):
    """Walk the compare chain with r1 = quest id; return the flag passed to the setter, or None."""
    r = {1: q, 2: 0}; z = False; pc = start
    for _ in range(limit):
        w = rom.u32(pc); cond = w >> 28
        ok = cond == 14 or (cond == 0 and z) or (cond == 1 and not z)
        if w == 0xe12fff1e and ok: return None                        # bx lr
        if (w >> 25) & 7 == 5:                                         # b / bl
            off = w & 0xFFFFFF
            if off & 0x800000: off -= 0x1000000
            t = pc + 8 + off * 4
            if ok:
                if t == SETFLAG: return r[1]
                pc = t; continue
            pc += 4; continue
        if (w >> 20) & 0xFF == 0x59 and (w >> 16) & 15 == 15:          # ldr rd, [pc, #imm]
            if ok: r[(w >> 12) & 15] = rom.u32(pc + 8 + (w & 0xFFF))
            pc += 4; continue
        if (w >> 25) & 7 == 1:                                         # data processing, immediate
            op, s, rn, rd, v = (w >> 21) & 15, (w >> 20) & 1, (w >> 16) & 15, (w >> 12) & 15, _imm(w)
            if ok:
                if op == 2: res = (r.get(rn, 0) - v) & 0xFFFFFFFF; r[rd] = res
                elif op == 10: res = (r.get(rn, 0) - v) & 0xFFFFFFFF
                elif op == 13: res = v; r[rd] = v
                else: raise ValueError('op %d at %x' % (op, pc))
                if s or op == 10: z = res == 0
            pc += 4; continue
        if w == 0xe320f000: pc += 4; continue                          # nop
        raise ValueError('instruction %08x at %x' % (w, pc))
    return None


def moga_quests(quest_ids):
    """Moga Woods unlock flag -> the quest whose completion sets it."""
    start = 0x636794   # first compare of 0x636778, after it loads the quest id into r1
    out = {}
    for q in quest_ids:
        f = _run(start, q)
        if f is not None: out[f] = q
    return out


if __name__ == '__main__':
    import glob, os
    from quests import QDIR
    qs = sorted(int(os.path.basename(f)[2:7]) for f in glob.glob(os.path.join(QDIR, 'q_*.quest')))
    print({hex(f): q for f, q in sorted(moga_quests(qs).items())})
    fp = flag_phase(); print({hex(f): fp[f] for f in (0x1F, 0x48, 0x54)})
