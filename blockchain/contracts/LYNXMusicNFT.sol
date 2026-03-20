// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract LYNXMusicNFT is ERC721, Ownable {

    uint256 public nextTokenId;

    struct Music {
        string title;
        string artist;
        string ipfsHash;
        uint256 timestamp;
    }

    mapping(uint256 => Music) public musicLibrary;

    event MusicMinted(
        uint256 tokenId,
        string title,
        string artist,
        string ipfsHash,
        address owner
    );

    constructor() 
        ERC721("LYNX Music NFT", "LYNX") 
        Ownable(msg.sender) 
    {}

    function mintMusicNFT(
        string memory _title,
        string memory _artist,
        string memory _ipfsHash
    ) public returns (uint256) {

        uint256 tokenId = nextTokenId;

        _safeMint(msg.sender, tokenId);

        musicLibrary[tokenId] = Music({
            title: _title,
            artist: _artist,
            ipfsHash: _ipfsHash,
            timestamp: block.timestamp
        });

        emit MusicMinted(tokenId, _title, _artist, _ipfsHash, msg.sender);

        nextTokenId++;

        return tokenId;
    }

    function getMusic(uint256 _tokenId)
        public
        view
        returns (
            string memory,
            string memory,
            string memory,
            uint256,
            address
        )
    {
        require(_ownerOf(_tokenId) != address(0), "Music NFT does not exist");

        Music memory m = musicLibrary[_tokenId];

        return (
            m.title,
            m.artist,
            m.ipfsHash,
            m.timestamp,
            ownerOf(_tokenId)
        );
    }

    function transferMusicOwnership(address _to, uint256 _tokenId) public {

        require(ownerOf(_tokenId) == msg.sender, "Not owner");

        safeTransferFrom(msg.sender, _to, _tokenId);
    }
}