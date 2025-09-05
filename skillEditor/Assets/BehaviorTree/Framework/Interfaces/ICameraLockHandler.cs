public interface ICameraLockHandler
{
    bool IsLockCamera { get; }

    bool IsLockSceneClick { get; }

    bool IsLockUiClick { get; }
}