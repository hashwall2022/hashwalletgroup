package com.hashapp.tools;

import java.math.BigInteger;

public class Helper {
    public static String bytesToHex(byte[] bytes) {
        BigInteger number = new BigInteger(1, bytes);
        StringBuilder hexString = new StringBuilder(number.toString(16));

        // 补全前导零
        while (hexString.length() < bytes.length * 2) {
            hexString.insert(0, '0');
        }

        return hexString.toString();
    }
    public static byte[] hexToBytes(String hex) {
        int len = hex.length();
        byte[] data = new byte[len / 2];

        for (int i = 0; i < len; i += 2) {
            data[i / 2] = (byte) ((Character.digit(hex.charAt(i), 16) << 4) + Character.digit(hex.charAt(i + 1), 16));
        }

        return data;
    }
}
