using System;

internal class TimerData : AbsTimerData
{
	private Action m_Action;

	public override Delegate Action
	{
		get
		{
			return this.m_Action;
		}
		set
		{
			this.m_Action = (value as Action);
		}
	}

	public override void DoAction()
	{
		this.m_Action();
	}
}

internal class TimerData<T> : AbsTimerData
{
	private Action<T> m_Action;

	private T arg1;

	public override Delegate Action
	{
		get
		{
			return this.m_Action;
		}
		set
		{
			this.m_Action = (value as Action<T>);
		}
	}

	public T Arg1
	{
		get
		{
			return this.arg1;
		}
		set
		{
			this.arg1 = value;
		}
	}

	public override void DoAction()
	{
		this.m_Action(this.arg1);
	}
}

internal class TimerData<T, U> : AbsTimerData
{
	private Action<T, U> m_Action;

	private T arg1;

	private U arg2;

	public override Delegate Action
	{
		get
		{
			return this.m_Action;
		}
		set
		{
			this.m_Action = (value as Action<T, U>);
		}
	}

	public T Arg1
	{
		get
		{
			return this.arg1;
		}
		set
		{
			this.arg1 = value;
		}
	}

	public U Arg2
	{
		get
		{
			return this.arg2;
		}
		set
		{
			this.arg2 = value;
		}
	}

	public override void DoAction()
	{
		this.m_Action(this.arg1, this.arg2);
	}
}

internal class TimerData<T, U, V> : AbsTimerData
{
	private Action<T, U, V> m_Action;

	private T arg1;

	private U arg2;

	private V arg3;

	public override Delegate Action
	{
		get
		{
			return this.m_Action;
		}
		set
		{
			this.m_Action = (value as Action<T, U, V>);
		}
	}

	public T Arg1
	{
		get
		{
			return this.arg1;
		}
		set
		{
			this.arg1 = value;
		}
	}

	public U Arg2
	{
		get
		{
			return this.arg2;
		}
		set
		{
			this.arg2 = value;
		}
	}

	public V Arg3
	{
		get
		{
			return this.arg3;
		}
		set
		{
			this.arg3 = value;
		}
	}

	public override void DoAction()
	{
		this.m_Action(this.arg1, this.arg2, this.arg3);
	}
}