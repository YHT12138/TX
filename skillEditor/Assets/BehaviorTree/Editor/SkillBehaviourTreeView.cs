using BT.Editor;
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Text;
using UnityEditor;
using UnityEditor.IMGUI.Controls;
using UnityEngine;

namespace BT
{
    public class SkillBehaviourTreeView : TreeView
    {
        private BehaviourTreeDataItem behaviourTreeDataItem;
        public Action<SkillBehaviourItem> OnSkillSelctionChangeEvent;//点击事件
        public Action<SkillBehaviourItem> OnSkillRightClickEvent;
        public Action OnTreeViewRightClickEvent;//空白区域右键事件
        public Action OnSelectedNoneEvent;
        BehaviourTreeData behaviourTreeData;

        public void OnEnable()
        {
            BuildRoot();
            UpdateTree();
        }

        protected override TreeViewItem BuildRoot()
        {
            if (behaviourTreeDataItem == null)
            {
                TreeViewItem treeViewItem = new TreeViewItem();
                behaviourTreeDataItem = new BehaviourTreeDataItem(behaviourTreeData);
            }

            return behaviourTreeDataItem;
        }

        public SkillBehaviourTreeView(BehaviourTreeData behaviourTreeData) : base(new TreeViewState())
        {
            this.behaviourTreeData = behaviourTreeData;
            this.showBorder = true;
        }

        public void UpdateTree()
        {
            behaviourTreeDataItem.children.Clear();
            if (behaviourTreeDataItem.behaviourTreeData.nodeList.Count > 0)
            {
                behaviourTreeDataItem.behaviourTreeData.nodeList.Sort(this.SortItemIdFunc);

                for (int i = 0; i < behaviourTreeDataItem.behaviourTreeData.nodeList.Count; i++)
                {
                    
                    SkillItemData skillItemData = behaviourTreeDataItem.behaviourTreeData.nodeList[i];
                    SkillBehaviourItem skillItem = new SkillBehaviourItem(skillItemData, behaviourTreeDataItem.depth + 1);
                    behaviourTreeDataItem.AddChild(skillItem);
                }
            }
        }

        private int SortItemIdFunc(SkillItemData a, SkillItemData b)
        {
            byte[] bytesA = Encoding.ASCII.GetBytes(a.SkillId.ToCharArray());
            byte[] bytesB = Encoding.ASCII.GetBytes(b.SkillId.ToCharArray());
            int max = Mathf.Min(bytesA.Length, bytesB.Length);

            for (int i = 0; i < max; i++)
            {
                if (bytesA[i] < bytesB[i])
                    return -1;

                if (bytesA[i] > bytesB[i])
                    return 1;
            }

            return 0;
        }

        public override void OnGUI(Rect rect)
        {
            base.OnGUI(rect);
        }

        protected override void SelectionChanged(IList<int> selectedIds)
        {
            foreach (var i in selectedIds)
            {
                SkillBehaviourItem skillBehaviourItem = (SkillBehaviourItem)FindItem(i, behaviourTreeDataItem);
                if (OnSkillSelctionChangeEvent != null)
                    OnSkillSelctionChangeEvent(skillBehaviourItem);
            }
        }

        //右键菜单
        protected override void ContextClickedItem(int id)
        {
            Event.current.Use();
            SkillBehaviourItem skillBehaviourItem = (SkillBehaviourItem)FindItem(id, behaviourTreeDataItem);
            if (skillBehaviourItem != null && OnSkillRightClickEvent != null)
                OnSkillRightClickEvent(skillBehaviourItem);
        }

        //右键菜单（空白区域）
        protected override void ContextClicked()
        {
            if (OnTreeViewRightClickEvent != null)
                OnTreeViewRightClickEvent();
        }

        //不能多选
        protected override bool CanMultiSelect(TreeViewItem item)
        {
            return false;
        }

        public void AddSkillItem(SkillItemData skillItem)
        {
            SkillBehaviourItem item = new SkillBehaviourItem(skillItem, behaviourTreeDataItem.depth + 1);
            behaviourTreeDataItem.AddChild(item);
            this.Reload();
            SetSelection(new int[] { item.id });
            SelectionChanged(new int[] { item.id });
        }

        public void DeleteSkillItem(SkillItemData skillItem)
        {
            int index = -1;
            for (int i = 0; i < behaviourTreeDataItem.children.Count; i++)
            {
                SkillBehaviourItem item = (SkillBehaviourItem)behaviourTreeDataItem.children[i];
                if (item.SkillItemData.SkillId == skillItem.SkillId)
                {
                    behaviourTreeDataItem.children.RemoveAt(i);
                    index = i;
                    break;
                }
            }

            if (index >= 0)
            {
                if (index >= behaviourTreeDataItem.children.Count)
                    index--;

                if (index != -1)
                {
                    SkillBehaviourItem item = (SkillBehaviourItem)behaviourTreeDataItem.children[index];
                    if (item != null)
                    {
                        SetSelection(new int[] { item.id });
                        SelectionChanged(new int[] { item.id });
                    }
                }
                else
                {
                    if (OnSelectedNoneEvent != null)
                        OnSelectedNoneEvent();
                }
            }
        }

        //设置默认选择
        public void SetDefaultSelect()
        {
            if (behaviourTreeDataItem.children.Count > 0)
            {
                IList<int> ids = GetSelection();
                if (ids.Count == 0)
                {
                    SkillBehaviourItem item = (SkillBehaviourItem)behaviourTreeDataItem.children[0];
                    IList<int> tempIds = new int[] { item.id };
                    SetSelection(tempIds);
                    SelectionChanged(tempIds);
                }
            }

        }
    }

    public class BehaviourTreeDataItem : TreeViewItem
    {
        private BehaviourTreeData mBehaviourTreeData;

        public BehaviourTreeData behaviourTreeData
        {
            get { return mBehaviourTreeData; }
            set { mBehaviourTreeData = value; }
        }

        public BehaviourTreeDataItem(BehaviourTreeData behaviourTreeData, int depth) : base(behaviourTreeData.GetHashCode(), depth, behaviourTreeData.name)
        {
            this.mBehaviourTreeData = behaviourTreeData;
            children = new List<TreeViewItem>();
        }

        public BehaviourTreeDataItem(BehaviourTreeData behaviourTreeData) : base(-1, -1, behaviourTreeData.name)
        {
            this.mBehaviourTreeData = behaviourTreeData;
            children = new List<TreeViewItem>();
        }
    }

    public class SkillBehaviourItem : TreeViewItem
    {
        private SkillItemData _mSkillItemData;

        public SkillItemData SkillItemData
        {
            get { return _mSkillItemData; }
            set { _mSkillItemData = value; }
        }

        public SkillBehaviourItem(SkillItemData skillItemData, int depth) : base(skillItemData.GetHashCode(), depth, string.IsNullOrEmpty(skillItemData.SkillName) ? skillItemData.SkillId : skillItemData.SkillId + "\t\t[" + skillItemData.SkillName + "]")
        {
            this._mSkillItemData = skillItemData;
            children = new List<TreeViewItem>();
        }

        public SkillBehaviourItem(SkillItemData skillItemData) : base(-1, -1, string.IsNullOrEmpty(skillItemData.SkillName) ? skillItemData.SkillId : skillItemData.SkillId + "\t\t[" + skillItemData.SkillName + "]")
        {
            this._mSkillItemData = skillItemData;
            children = new List<TreeViewItem>();
        }
    }
}
