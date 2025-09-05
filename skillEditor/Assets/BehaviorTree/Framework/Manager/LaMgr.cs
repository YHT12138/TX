
public class LaMgr : Singleton<LaMgr>
{

    private ILanguageParser m_Parser;

    public void Init(ILanguageParser parser, LanguageType type)
    {
        this.m_Parser = parser;
        this.m_Parser.Type = type;
    }

    public string GetLa(string id)
    {
        if (this.m_Parser == null)
            return "UnKnow:" + id;

        return this.m_Parser.GetLa(id);
    }

    public LanguageType Type
    {
        get
        {
            if (this.m_Parser != null)
                return this.m_Parser.Type;

            return LanguageType.Default;
        }
        set
        {
            if (this.m_Parser != null)
                this.m_Parser.Type = value;
        }
    }
}
