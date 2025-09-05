using UnityEngine;
using UnityEditor;
using System.Collections;

namespace BT.Editor
{
    public static class BehaviorSkillTreeMenu
    {
        [MenuItem("Tools/SkillEditor/Open Editor", false, 1)]
        public static void OpenFsmEditor()
        {
            BehaviorTreeSkillEditor.ShowWindow();
        }

        [MenuItem("Tools/SkillEditor/Shortcut Setup", false)]
        public static void OpenShortcutSetup()
        {
            SetupShortcutsEditor.ShowWindow();
        }
    }
}