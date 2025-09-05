using System.Collections.Generic;

public class AudioManager : Singleton<AudioManager>
{
    private AudioPlayer m_BgmPlayer;
    private string m_CurBgm;
    private Dictionary<string, List<AudioPlayer>> m_AudioStore = new Dictionary<string, List<AudioPlayer>>();

    private bool m_MusicEnable = true;
    private bool m_SoundEnable = true;

    /// <summary>
    /// 获取一个音频播放器
    /// </summary>
    /// <param Name="clipName"></param>
    /// <returns></returns>
    private AudioPlayer GetPlayer(string clipName)
    {
        if (!this.m_AudioStore.ContainsKey(clipName))
            this.m_AudioStore.Add(clipName, new List<AudioPlayer>());

        List<AudioPlayer> list = this.m_AudioStore[clipName];
        AudioPlayer audioPlayer = null;
        if (list.Count <= 0)
        {
            audioPlayer = new AudioPlayer();
        }
        else
        {
            audioPlayer = list[0];
            list.RemoveAt(0);
        }
        
        audioPlayer.Impl();

        return audioPlayer;
    }

    /// <summary>
    /// 回收音频播放器
    /// </summary>
    /// <param Name="player"></param>
    private void RecoverPlayer(AudioPlayer player)
    {
        player.Stop();
        player.Recover();

        if (!this.m_AudioStore.ContainsKey(player.AudioName))
            this.m_AudioStore.Add(player.AudioName, new List<AudioPlayer>());

        List<AudioPlayer> list = this.m_AudioStore[player.AudioName];
        list.Add(player);
    }


    public void PlayBgm(string clipName)
    {
        this.m_CurBgm = clipName;
        if (!this.MusicEnable)
            return;

        if (this.m_BgmPlayer == null)
        {
            //获取一个新的对象
            this.m_BgmPlayer = GetPlayer(clipName);
        }
        else
        {
            if (this.m_BgmPlayer.AudioName != this.m_CurBgm)
            {
                //回收并获取一个新的播放对象
                RecoverPlayer(this.m_BgmPlayer);

                this.m_BgmPlayer = GetPlayer(clipName);
            }
        }
        if (this.m_BgmPlayer.AudioName != clipName)
            this.m_BgmPlayer.Play(clipName, AudioSubFolderName.Bgm, true);
        else
            this.m_BgmPlayer.Resume();
    }


    public void StopBgm()
    {
        if (this.m_BgmPlayer != null)
            this.m_BgmPlayer.Stop();
    }

    public void PauseBgm()
    {
        if (this.m_BgmPlayer != null)
            this.m_BgmPlayer.Pause();
    }

    public void ResumeBgm()
    {
        if (!this.MusicEnable)
            return;

        if (this.m_BgmPlayer == null)
        {
            PlayBgm(this.m_CurBgm);
            return;
        }

        if (this.m_BgmPlayer != null)
        {
            if (this.m_BgmPlayer.AudioName != this.m_CurBgm)
                PlayBgm(this.m_CurBgm);
            else
                this.m_BgmPlayer.Resume();
        }
    }


    public void PlaySound(string clipName)
    {
        if (!this.SoundEnable)
            return;

        AudioPlayer soundPlayer = GetPlayer(clipName);
        soundPlayer.AddEventListener(AudioEventType.Complete, SoundPlayCompleteHandler);

        soundPlayer.Play(clipName, AudioSubFolderName.Sound, false);
    }

    private void SoundPlayCompleteHandler(IEventListener<AudioEventType> target, object args)
    {
        AudioPlayer audioPlayer = target as AudioPlayer;
        if (audioPlayer != null)
            RecoverPlayer(audioPlayer);
    }

    public bool MusicEnable
    {
        get { return this.m_MusicEnable; }
        set { this.m_MusicEnable = value; }
    }

    public bool SoundEnable
    {
        get { return this.m_SoundEnable; }
        set { this.m_SoundEnable = value; }
    }
}