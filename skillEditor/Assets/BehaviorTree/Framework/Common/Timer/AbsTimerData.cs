using System;

internal abstract class AbsTimerData
{
	private uint m_Id;

	private float m_Interval;

	private float m_NextTick;

	public uint Id
	{
		get
		{
			return this.m_Id;
		}
		set
		{
			this.m_Id = value;
		}
	}

	public float Interval
	{
		get
		{
			return this.m_Interval;
		}
		set
		{
			this.m_Interval = value;
		}
	}

	public float NextTick
	{
		get
		{
			return this.m_NextTick;
		}
		set
		{
			this.m_NextTick = value;
		}
	}

	public abstract Delegate Action
	{
		get;
		set;
	}

	public abstract void DoAction();
}