public interface ILanguageParser
{
    string GetLa(string key);

    LanguageType Type { get; set; }
}