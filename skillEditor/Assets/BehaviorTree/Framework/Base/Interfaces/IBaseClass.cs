using System;

public interface IBaseClass
{
    void Log(params object[] info);

    void LogWarning(params object[] info);

    void LogError(params object[] info);

    void LogException(Exception exp);
}