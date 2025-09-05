using UnityEngine;

public class AlwaysCache : MonoBehaviour
{
    void Awake()
    {
        DontDestroyOnLoad(this);
    }
}
