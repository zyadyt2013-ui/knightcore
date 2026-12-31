//! KnightCore analysis logic: JavaScript handles the screen, Rust decides the move label.

/// Returns 0 brilliant, 1 great, 2 best, 3 tricky, 4 excellent,
/// 5 good, 6 miss, 7 inaccuracy, 8 mistake, 9 blunder.
/// Flags: 1 = engine's best move, 2 = sacrifice, 4 = previous move bad, 8 = recapture.
#[unsafe(no_mangle)]
pub extern "C" fn kc_classify(best_wp: f64, played_wp: f64, gap: f64, opp_gap: f64, flags: u32) -> u32 {
    let (best, sac) = (flags & 1 != 0, flags & 2 != 0);
    let (prev_bad, recap) = (flags & 4 != 0, flags & 8 != 0);
    let diff = best_wp - played_wp;
    let loss = if diff < 0.0 { 0.0 } else { diff };

    if best || loss < 0.5 {
        return if sac && played_wp >= 40.0 && best_wp < 85.0 {
            0
        } else if gap >= 12.0 && best_wp < 97.0 && !recap {
            1
        } else {
            2
        };
    }
    let tricky = !recap && loss < 5.0 && (40.0..92.0).contains(&played_wp) && (sac || opp_gap >= 18.0);
    match loss {
        _ if tricky => 3,
        l if l < 2.0 => 4,
        l if l < 5.0 => 5,
        l if l < 20.0 && prev_bad && best_wp >= 65.0 => 6,
        l if l < 10.0 => 7,
        l if l < 20.0 => 8,
        _ => 9,
    }
}
