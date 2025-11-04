const contractAddress = "0x1f8d6ca4589bc91e2f05491a605becb894fdf4b9";
const abi = []; // Add MMON token ABI here

let signer, provider, contract;

async function connectWallet() {
  if (window.ethereum) {
    provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = provider.getSigner();
    contract = new ethers.Contract(contractAddress, abi, signer);
    alert("Wallet Connected!");
  } else {
    alert("Please install MetaMask.");
  }
}

async function swapTokens() {
  alert("Swap function coming soon (Testnet UI ready)");
}

async function addLiquidity() {
  alert("Liquidity pool function coming soon (Testnet UI ready)");
}

document.getElementById("connect").onclick = connectWallet;
document.getElementById("swap").onclick = swapTokens;
document.getElementById("add-liquidity").onclick = addLiquidity;
