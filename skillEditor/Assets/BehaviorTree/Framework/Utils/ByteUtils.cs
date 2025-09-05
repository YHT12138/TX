public class ByteUtils
{

    public static int GetInt32(byte[] bytes, int startIndex)
    {
        int value = 0;
        value += (int)bytes[startIndex];
        value += (int)(bytes[startIndex + 1] << 8);
        value += (int)(bytes[startIndex + 2] << 16);
        value += (int)(bytes[startIndex + 3] << 24);

        return value;
    }

    public static int WriteInt32(byte[] bytes, int startIndex, int value)
    {
        bytes[startIndex] = (byte)value;
        bytes[startIndex + 1] = (byte)(value >> 8);
        bytes[startIndex + 2] = (byte)(value >> 16);
        bytes[startIndex + 3] = (byte)(value >> 24);

        return 4;
    }
}