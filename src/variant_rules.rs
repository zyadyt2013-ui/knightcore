#[unsafe(no_mangle)]
pub extern "C" fn kc_variant_winner(
    variant: u32,
    white_king_square: u32,
    black_king_square: u32,
    white_checks: u32,
    black_checks: u32,
) -> u32 {
    match variant {
        // King of the Hill: a king reaching one of the four center squares wins.
        1 if [27, 28, 35, 36].contains(&white_king_square) => 1,
        1 if [27, 28, 35, 36].contains(&black_king_square) => 2,
        // Three-check: the first side to give three checks wins.
        2 if white_checks >= 3 => 1,
        2 if black_checks >= 3 => 2,
        _ => 0,
    }
}

