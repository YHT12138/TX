public interface IInputHandler
{
    void StartHandler();

    void ExitHandler();

    void OnUpdate(float deltaTime);

    void OnMouseLeftUp();

    void OnMouseLeftUpAnyWhere();

    void OnMouseLeftDown();

    bool OnMouseLeftKeepDown();

    void OnMouseRightUp();

    void OnMouseRightUpAnyWhere();

    void OnMouseRightDown();

    void OnMouseRightKeepDown();
}