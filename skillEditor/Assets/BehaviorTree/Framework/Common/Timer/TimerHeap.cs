using System;
using System.Collections.Generic;
using UnityEngine;

public class TimerHeap : Singleton<TimerHeap>, IUpdate, IForceLateUpdate
{
    private float m_Timestamp;

	private uint m_NextTimerID;

    private List<AbsTimerData> m_Timers = new List<AbsTimerData>();
    private List<AbsTimerData> m_ForceTimers = new List<AbsTimerData>();

    public TimerHeap()
    {
        this.m_Timestamp = 0;
        UpdateManager.Instance.AddHandler(this);
    }


    public uint AddTimerForce(float interval, Action handler)
    {
        TimerData timerData = GetTimerForceData<TimerData>(new TimerData(), 0, interval);
        timerData.Action = handler;
        return AddTimerForce(timerData);
    }

    public uint CallLaterForce(Action handler)
    {
        TimerData timerData = GetTimerForceData<TimerData>(new TimerData(), 0.05f, 0);
        timerData.Action = handler;
        return AddTimerForce(timerData);
    }

    public uint CallLaterForce(float delay, Action handler)
    {
        TimerData timerData = GetTimerForceData<TimerData>(new TimerData(), delay, 0);
        timerData.Action = handler;
        return AddTimerForce(timerData);
    }

    public uint CallLaterForce<T>(float delay, Action<T> handler, T arg1)
    {
        TimerData<T> timerData = GetTimerForceData<TimerData<T>>(new TimerData<T>(), delay, 0);
        timerData.Action = handler;
        timerData.Arg1 = arg1;
        return AddTimerForce(timerData);
    }

    public uint CallLaterForce<T, U>(float delay, Action<T, U> handler, T arg1, U arg2)
    {
        TimerData<T, U> timerData = GetTimerForceData<TimerData<T, U>>(new TimerData<T, U>(), delay, 0);
        timerData.Action = handler;
        timerData.Arg1 = arg1;
        timerData.Arg2 = arg2;
        return AddTimerForce(timerData);
    }

    public uint CallLaterForce<T, U, V>(float delay, Action<T, U, V> handler, T arg1, U arg2, V arg3)
    {
        TimerData<T, U, V> timerData = GetTimerForceData<TimerData<T, U, V>>(new TimerData<T, U, V>(), delay, 0);
        timerData.Action = handler;
        timerData.Arg1 = arg1;
        timerData.Arg2 = arg2;
        timerData.Arg3 = arg3;
        return AddTimerForce(timerData);
    }



    public uint AddTimer(float interval, Action handler)
    {
        TimerData timerData = GetTimerData<TimerData>(new TimerData(), 0, interval);
        timerData.Action = handler;
        return AddTimer(timerData);
    }

    public uint CallLater(Action handler)
    {
        TimerData timerData = GetTimerData<TimerData>(new TimerData(), 0.05f, 0);
        timerData.Action = handler;
        return AddTimer(timerData);
    }

    public uint CallLater(float delay, Action handler)
	{
		TimerData timerData = GetTimerData<TimerData>(new TimerData(), delay, 0);
		timerData.Action = handler;
		return AddTimer(timerData);
	}

	public uint CallLater<T>(float delay, Action<T> handler, T arg1)
	{
		TimerData<T> timerData = GetTimerData<TimerData<T>>(new TimerData<T>(), delay, 0);
		timerData.Action = handler;
		timerData.Arg1 = arg1;
		return AddTimer(timerData);
	}

	public uint CallLater<T, U>(float delay, Action<T, U> handler, T arg1, U arg2)
	{
		TimerData<T, U> timerData = GetTimerData<TimerData<T, U>>(new TimerData<T, U>(), delay, 0);
		timerData.Action = handler;
		timerData.Arg1 = arg1;
		timerData.Arg2 = arg2;
		return AddTimer(timerData);
	}

	public uint CallLater<T, U, V>(float delay, Action<T, U, V> handler, T arg1, U arg2, V arg3)
	{
		TimerData<T, U, V> timerData = GetTimerData<TimerData<T, U, V>>(new TimerData<T, U, V>(), delay, 0);
		timerData.Action = handler;
		timerData.Arg1 = arg1;
		timerData.Arg2 = arg2;
		timerData.Arg3 = arg3;
		return AddTimer(timerData);
	}

	public void RemoveTimer(uint timerId)
    {
        RemoveTimerFromList(timerId, this.m_Timers);
        RemoveTimerFromList(timerId, this.m_ForceTimers);
	}

    private void RemoveTimerFromList(uint timerId, List<AbsTimerData> list)
    {
        if (list.Count > 0)
        {
            int index = -1;
            for (int i = 0; i < list.Count; i++)
            {
                if (list[i].Id == timerId)
                {
                    index = i;
                    break;
                }
            }

            if (index >= 0)
                list.RemoveAt(index);
        }
    }

    private AbsTimerData GetTimeData(uint timerId)
    {
        int len = this.m_Timers.Count;
        for (int i = 0; i < len; i++)
        {
            if (this.m_Timers[i].Id == timerId)
                return this.m_Timers[i];
        }

        return null;
    }

	public void OnUpdate(float deltaTime)
    {
        this.m_Timestamp += deltaTime;

		while (this.m_Timers.Count > 0)
		{
			AbsTimerData absTimerData = this.m_Timers[0];

			if (this.Timestamp < absTimerData.NextTick)
			{
				break;
			}

            this.m_Timers.RemoveAt(0);

            if (absTimerData.Interval > 0)
			{
				absTimerData.NextTick += absTimerData.Interval;
                AddTimer(absTimerData);

				absTimerData.DoAction();
			}
			else
			{
                RemoveTimer(absTimerData.Id);
				absTimerData.DoAction();
			}
		}
	}

    public void OnLateUpdate(float deltaTime)
    {
        while (this.m_ForceTimers.Count > 0)
        {
            AbsTimerData absTimerData = this.m_ForceTimers[0];

            if (Time.time < absTimerData.NextTick)
            {
                break;
            }

            this.m_ForceTimers.RemoveAt(0);

            if (absTimerData.Interval > 0)
            {
                absTimerData.NextTick += absTimerData.Interval;
                AddTimerForce(absTimerData);

                absTimerData.DoAction();
            }
            else
            {
                RemoveTimer(absTimerData.Id);
                absTimerData.DoAction();
            }
        }
    }

    public void Reset()
	{
		this.m_Timers.Clear();
    }

    private uint AddTimerForce(AbsTimerData p)
    {
        this.m_ForceTimers.Add(p);
        this.m_ForceTimers.Sort(Sort);

        UpdateManager.Instance.AddHandler(this);
        return p.Id;
    }

    private uint AddTimer(AbsTimerData p)
	{
        this.m_Timers.Add(p);
        this.m_Timers.Sort(Sort);

        UpdateManager.Instance.AddHandler(this);
		return p.Id;
	}

    private int Sort(AbsTimerData a, AbsTimerData b)
    {
        if (a.NextTick < b.NextTick)
        {
            return -1;
        }
        else if (a.NextTick > b.NextTick)
        {
            return 1;
        }

        return 0;
    }

    private T GetTimerForceData<T>(T p, float delay, float interval) where T : AbsTimerData
    {
        p.Interval = interval;
        p.Id = (m_NextTimerID += 1u);
        p.NextTick = Time.time + delay;
        return p;
    }

    private T GetTimerData<T>(T p, float delay, float interval) where T : AbsTimerData
	{
		p.Interval = interval;
		p.Id = (m_NextTimerID += 1u);
		p.NextTick = this.Timestamp + delay;
		return p;
	}


    public float Timestamp
    {
        get { return this.m_Timestamp; }
    }

    public void ResetTime(float value)
    {
        this.m_Timestamp = value;
    }

    public void FixTime(float value)
    {
        this.m_Timestamp += value;
    }
}