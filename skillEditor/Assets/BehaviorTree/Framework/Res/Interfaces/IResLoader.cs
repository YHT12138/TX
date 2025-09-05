using System;

public interface IResLoader
{

    object Load(string path,Type type);

    void LoadAsync(string path,Type type);

    float Progress { get; }

    bool IsDone { get; }

    object Resource { get; }

    string Path { get; }
}