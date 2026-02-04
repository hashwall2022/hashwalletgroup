// import { keccak_256 } from 'js-sha3'

// export function parseUnits(value: string, decimals: number) {
//     const multiplier = BigInt(10) ** BigInt(decimals);
//     const parts = value.toString().split('.');
//     let wei = BigInt(parts[0]) * multiplier;

//     // Handle decimal part if exists
//     if (parts.length > 1) {
//         let decimalPart = parts[1];
//         // Normalize the decimal part to the length of decimals
//         const decimalMultiplier = multiplier / BigInt(10 ** decimalPart.length);
//         wei += BigInt(decimalPart) * decimalMultiplier;
//     }

//     return wei.toString();
// }

// export function formatUnits(value: string, decimals: number) {
//     const divisor = BigInt(10) ** BigInt(decimals);
//     const wei = BigInt(value);
//     const integerPart = wei / divisor;
//     const decimalPart = wei % divisor;

//     // Format decimal part to ensure it has the correct number of zeros
//     let decimalString = decimalPart.toString();
//     const zerosNeeded = decimals - decimalString.length;
//     decimalString = '0'.repeat(zerosNeeded) + decimalString;

//     // Strip trailing zeros
//     decimalString = decimalString.replace(/0+$/, '');

//     if (decimalString === '') {
//         return integerPart.toString();
//     }

//     return `${integerPart}.${decimalString}`;
// }

// function padLeft(data: string, bytes: number) {
//     return '0'.repeat(bytes * 2 - data.length) + data;
// }

// export function generateTransferData(recipient: string, amount: string) {
//     const functionSignature = 'transfer(address,uint256)';
//     const hash = keccak_256(functionSignature).slice(0, 8); // 取前4字节

//     const encodedRecipient = padLeft(recipient.slice(2), 32);  // 去掉地址的'0x'并左填充
//     const encodedAmount = padLeft(BigInt(amount).toString(16), 32);  // 将金额转换为16进制并左填充

//     return '0x' + hash + encodedRecipient + encodedAmount;
// }