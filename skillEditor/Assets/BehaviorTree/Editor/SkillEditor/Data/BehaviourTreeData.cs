using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Text;
using UnityEngine;

namespace BT
{
    [System.Serializable]
    public class BehaviourTreeData
    {
        public string name;
        public List<SkillItemData> nodeList = new List<SkillItemData>();

        public SkillItemData NewSkill()
        {
            SkillItemData skillItem = new SkillItemData();
            skillItem.SkillId = GenSkillId();
            for (int i = 0; i < nodeList.Count; i++)
            {
                SkillItemData temp = nodeList[i];
                if (temp.SkillId == skillItem.SkillId)
                {
                    Debug.LogError("已经存在技能：" + skillItem.SkillId);
                    return null;
                }
            }
            nodeList.Add(skillItem);
            return skillItem;
        }

        public SkillItemData CopyAndPasteSkill(SkillItemData skillItem)
        {
            string content = PropertySerializer.ObjectToString(skillItem);
            skillItem = (SkillItemData)PropertySerializer.StringToObject(content, typeof(SkillItemData));
            skillItem.SkillId = GenSkillId();
            for (int i = 0; i < nodeList.Count; i++)
            {
                SkillItemData temp = nodeList[i];
                if (temp.SkillId == skillItem.SkillId)
                {
                    Debug.LogError("已经存在技能：" + skillItem.SkillId);
                    return null;
                }
            }
            nodeList.Add(skillItem);
            return skillItem;
        }

        public void RemoveSkill(SkillItemData skillItem)
        {
            if (skillItem == null)
                return;

            for (int i = 0; i < nodeList.Count; i++)
            {
                SkillItemData temp = nodeList[i];
                if (temp != null && temp.SkillId == skillItem.SkillId)
                {
                    nodeList.RemoveAt(i);
                    break;
                }
            }
        }

        public bool HasSkillId(string skillId)
        {
            if (!string.IsNullOrEmpty(skillId))
            {
                for (int i = 0; i < nodeList.Count; i++)
                {
                    SkillItemData temp = nodeList[i];
                    if (temp.SkillId == skillId)
                        return true;
                }
            }
            return false;
        }

        string GenSkillId()
        {
            return "新技能" + DateTime.Now.Ticks;
        }
    }
}