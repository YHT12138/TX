using UnityEngine;
using UnityEngine.EventSystems;

public class GameButton : MonoBehaviour, IPointerDownHandler, IPointerUpHandler
{

    public Vector3 OnPressScale = new Vector3(0.9f, 0.9f, 0.9f);
    public void OnPointerDown(PointerEventData eventData)
    {
        this.gameObject.transform.localScale = OnPressScale;
    }

    public void OnPointerUp(PointerEventData eventData)
    {
        this.gameObject.transform.localScale = Vector3.one;
    }
}