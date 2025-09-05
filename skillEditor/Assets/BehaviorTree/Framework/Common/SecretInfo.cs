#if MAIN_CONTAIN

using System;
using System.IO;
using System.Security.Cryptography;
using System.Text;
using UnityEngine;

public class ABSecretInfo
{
    #region 对称算法 
    public static uint MagicNum = 0xA7B8C9D0;

    public static byte[] EncryptData(byte[] toEncryptBytes)
    {
        try
        {
            byte[] bytes = new byte[toEncryptBytes.Length];
            for (int i = 0; i < toEncryptBytes.Length; i++)
            {
                toEncryptBytes[i] = (byte)(~toEncryptBytes[i]);

                bytes[i] = toEncryptBytes[i];
            }
            return bytes;
        }
        catch
        {
#if UNITY_EDITOR || DEVELOPMENT
            LogMgr.Instance.LogError("[EncryptData] exception");
#endif
            return null;
        }
    }

    public static byte[] DecryptData(byte[] toDecryptBytes)
    {
        try
        {
            for (int i = 8; i < toDecryptBytes.Length; i++)
            {
                toDecryptBytes[i] = (byte)(~toDecryptBytes[i]);
            }
            return toDecryptBytes;
        }
        catch
        {
#if UNITY_EDITOR || DEVELOPMENT
            LogMgr.Instance.LogError("[DecryptData] exception");
#endif
            return null;
        }
    }

    public static byte[] EncryptDll(byte[] toEncryptBytes)
    {
        try
        {
            byte[] bytes = new byte[toEncryptBytes.Length];
            for (int i = 0; i < toEncryptBytes.Length; i++)
            {
                toEncryptBytes[i] = (byte)(~toEncryptBytes[i]);

                if (i % 3 == 0)
                {
                    toEncryptBytes[i] += 3;
                }

                bytes[i] = toEncryptBytes[i];
            }
            return bytes;
        }
        catch
        {
#if UNITY_EDITOR || DEVELOPMENT
            LogMgr.Instance.LogError("[EncryptDll] exception");
#endif
            return null;
        }
    }

    public static byte[] DecryptDll(byte[] toDecryptBytes, int startIndex = 8)
    {
        try
        {
            for (int i = startIndex; i < toDecryptBytes.Length; i++)
            {
                if ((i - startIndex) % 3 == 0)
                {
                    toDecryptBytes[i] -= 3;
                }

                toDecryptBytes[i] = (byte)(~toDecryptBytes[i]);
            }
            return toDecryptBytes;
        }
        catch
        {
#if UNITY_EDITOR || DEVELOPMENT
            LogMgr.Instance.LogError("[DecryptData] exception");
#endif
            return null;
        }
    }

    public static bool IsDecryptFile(byte[] sourceBytes, string file)
    {
        if (sourceBytes == null || sourceBytes.Length <= 8)
        {
            return false;
        }

        byte[] magicNumBytes = null;
        byte[] dataLengthBytes = null;
        GetFileInfo(sourceBytes, out magicNumBytes, out dataLengthBytes);

        uint readMagicNum = BitConverter.ToUInt32(magicNumBytes, 0);
        int readDataLength = BitConverter.ToInt32(dataLengthBytes, 0);

        if (readMagicNum == ABSecretInfo.MagicNum && readDataLength == sourceBytes.Length - 8)
        {
            return true;
        }
        else
        {
            return false;
        }
    }

    public static void GetFileInfo(byte[] sourceBytes, out byte[] magicNumBytes, out byte[] dataLengthBytes)
    {
        magicNumBytes = new byte[4];
        dataLengthBytes = new byte[4];
        for (int j = 0; j < 4; j++)
        {
            magicNumBytes[j] = sourceBytes[j];
        }
        for (int k = 0; k < 4; k++)
        {
            dataLengthBytes[k] = sourceBytes[4 + k];
        }
    }
    #endregion
}


#endif