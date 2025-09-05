using UnityEngine;

public class AudioPlayer : EventListener<AudioEventType>
{
    private GameObject m_Root;
    private AudioSource m_Source;
    private bool m_Loop;
    private AudioCoroutine m_Coroutine;
    private string m_AudioName;

    /// <summary>
    /// 播放
    /// </summary>
    /// <param Name="clipName"></param>
    /// <param Name="subFolder"></param>
    /// <param Name="loop"></param>
    public void Play(string clipName, AudioSubFolderName subFolder, bool loop = false)
    {
        Stop();

        this.m_Root.name = "AudioPlayer" + clipName;
        this.m_AudioName = clipName;
        this.m_Source.clip = GameResMgr.Instance.GetAudioClip(clipName, subFolder);
        this.m_Source.loop = loop;
        this.m_Source.Play();

        ClearCoroutine();

        if (!loop)
            RunCoroutine(this.m_Source.clip);
    }

    public bool IsPlaying
    {
        get
        {
            if (this.m_Source != null && this.m_Source.clip != null)
                return this.m_Source.isPlaying;

            return false;
        }
    }

    public void Play()
    {
        if (this.m_Source.clip != null && !this.m_Source.isPlaying)
        {
            this.m_Source.Play();
        }
    }

    public void Stop()
    {
        ClearCoroutine();

        if (this.m_Source.clip != null)
        {
            this.m_Source.Stop();
        }
    }

    public void Pause()
    {
        if (this.m_Source.clip != null)
        {
            this.m_Source.Pause();
        }
    }

    public void Resume()
    {
        Play();
    }

    private void RunCoroutine(AudioClip clip)
    {
        if (this.m_Coroutine != null)
            this.m_Coroutine.Play(clip);
    }

    private void ClearCoroutine()
    {
        if (this.m_Coroutine != null)
            this.m_Coroutine.ClearCoroutine();
    }

    private void AudioPlayCompleteHandler()
    {
        this.DispatchEvent(AudioEventType.Complete);
    }

    public string AudioName
    {
        get { return this.m_AudioName; }
    }

    public void Impl()
    {
        if (this.m_Root == null)
        {
            this.m_Root = new GameObject();
            //this.m_Root.Name = "AudioPlayer";
            this.m_Root.transform.SetParent(GameResMgr.Instance.AudioTransform);
        }
        this.m_Root.SetActive(true);

        if (this.m_Source == null)
        {
            this.m_Source = this.m_Root.AddComponent<AudioSource>();
        }

        if (this.m_Coroutine == null)
        {
            this.m_Coroutine = this.m_Root.AddComponent<AudioCoroutine>();
            this.m_Coroutine.Init(AudioPlayCompleteHandler);
        }
    }

    public void Recover()
    {
        ClearCoroutine();
        this.m_Root.SetActive(false);
    }
}