using System;
using UnityEngine;
using UnityEngine.EventSystems;

public class TooltipBinder : MonoBehaviour
{
    public TooltipType Type = TooltipType.Text;

    public string Tooltip;

    public object[] Args;

    public Func<object[], string> DynamicDescFunc;


    // Start is called before the first frame update
    void Start()
    {
        UIEventListener.Get(this.gameObject).onDown = KeyDownHandler;
        UIEventListener.Get(this.gameObject).onUp = KeyUpHandler;
    }

    private void KeyDownHandler(PointerEventData pData)
    {
        switch (Type)
        {
            case TooltipType.Text:
                TooltipMgr.Instance.Show(this.Tooltip);

                break;

            case TooltipType.Language:
                TooltipMgr.Instance.Show(LaMgr.Instance.GetLa(this.Tooltip));

                break;

            case TooltipType.Dynamic:
                if (this.DynamicDescFunc != null)
                {
                    TooltipMgr.Instance.Show(this.DynamicDescFunc(this.Args));
                }

                break;
        }
    }

    private void KeyUpHandler(PointerEventData pData)
    {
        TooltipMgr.Instance.Hide();
    }
}
