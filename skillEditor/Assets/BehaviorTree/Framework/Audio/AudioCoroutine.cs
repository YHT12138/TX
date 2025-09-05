using System;
using System.Collections;
using UnityEngine;
using UnityEngine.Events;

public class AudioCoroutine : MonoBehaviour
{
    private Coroutine m_Coroutine;
    private Action m_Callback;

    public void Init(Action doneHandler)
    {
        this.m_Callback = doneHandler;
    }

    public void Play(AudioClip clip)
    {
        ClearCoroutine();

        this.m_Coroutine = StartCoroutine(AudioPlayFinished(clip.length, CompleteHandler));
    }

    private IEnumerator AudioPlayFinished(float time, UnityAction callback)
    {
        yield return new WaitForSeconds(time);
        this.m_Coroutine = null;

        callback.Invoke();
    }

    private void CompleteHandler()
    {
        if (this.m_Callback != null)
            this.m_Callback();
    }

    public void ClearCoroutine()
    {
        if (this.m_Coroutine != null)
        {
            StopCoroutine(this.m_Coroutine);
            this.m_Coroutine = null;
        }
    }
}