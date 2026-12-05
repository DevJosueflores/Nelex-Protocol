// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/// @title Nelex Protocol — NELEX
/// @notice Token de gás da Nelex Protocol, Layer 2 sobre Ethereum (Arbitrum Orbit).
/// @dev Suprimento total fixo: 7.000.000.000 NELEX (18 decimais).
///      Não há mint após o deploy. O dono pode apenas queimar (burn) via ERC20Burnable.
///      Este contrato é o token ERC-20 na Ethereum (L1) usado como gas token da L2.
contract Nelex is ERC20, ERC20Burnable, Ownable {
    uint256 public constant TOTAL_SUPPLY = 7_000_000_000 * 10 ** 18;

    constructor(address initialOwner) ERC20("Nelex Protocol", "NELEX") Ownable(initialOwner) {
        _mint(initialOwner, TOTAL_SUPPLY);
    }
}
