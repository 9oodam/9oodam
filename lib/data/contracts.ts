export interface Contract {
  name: string;
  language: string;
  chain: string;
  description: string;
  github?: string;
  codePreview: string;
}

export const contracts: Contract[] = [
  {
    name: "AirdropManager",
    language: "Solidity",
    chain: "Rootstock",
    description:
      "Smart contract for managing token airdrops with Merkle tree verification and claim tracking.",
    github: "https://github.com",
    codePreview: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract AirdropManager {
    bytes32 public merkleRoot;
    mapping(address => bool) public claimed;

    function claim(bytes32[] calldata proof)
        external
    {
        require(!claimed[msg.sender], "Already claimed");
        // verify merkle proof...
    }
}`,
  },
  {
    name: "SuiMarketplace",
    language: "Move",
    chain: "Sui",
    description:
      "Decentralized marketplace module for Sui with listing, buying, and royalty enforcement.",
    github: "https://github.com",
    codePreview: `module marketplace::listing {
    use sui::object::{Self, UID};
    use sui::transfer;
    use sui::tx_context::TxContext;

    struct Listing has key, store {
        id: UID,
        price: u64,
        seller: address,
    }

    public fun create_listing(
        price: u64,
        ctx: &mut TxContext
    ): Listing { /* ... */ }
}`,
  },
  {
    name: "PasswordDApp",
    language: "Rust",
    chain: "Solana",
    description:
      "Anchor program for encrypted on-chain password storage with account-based access control.",
    github: "https://github.com",
    codePreview: `use anchor_lang::prelude::*;

#[program]
pub mod password_dapp {
    use super::*;

    pub fn store_password(
        ctx: Context<StorePassword>,
        encrypted_data: Vec<u8>,
    ) -> Result<()> {
        let vault = &mut ctx.accounts.vault;
        vault.owner = ctx.accounts.user.key();
        vault.data = encrypted_data;
        Ok(())
    }
}`,
  },
  {
    name: "DAOGovernance",
    language: "Solidity",
    chain: "Base",
    description:
      "On-chain governance contract with proposal creation, voting, and execution with timelock.",
    github: "https://github.com",
    codePreview: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract DAOGovernance {
    struct Proposal {
        string description;
        uint256 forVotes;
        uint256 againstVotes;
        uint256 deadline;
        bool executed;
    }

    mapping(uint256 => Proposal) public proposals;

    function vote(uint256 id, bool support)
        external { /* ... */ }
}`,
  },
  {
    name: "BridgeVault",
    language: "Solidity",
    chain: "Ethereum",
    description:
      "Cross-chain bridge vault contract handling token locking and minting on destination chains.",
    github: "https://github.com",
    codePreview: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract BridgeVault {
    event TokensLocked(
        address indexed token,
        uint256 amount,
        uint256 destChainId
    );

    function lockTokens(
        address token,
        uint256 amount,
        uint256 destChainId
    ) external { /* ... */ }
}`,
  },
];
