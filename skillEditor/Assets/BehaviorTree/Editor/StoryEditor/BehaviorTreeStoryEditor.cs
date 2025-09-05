using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using UnityEditor;
using UnityEngine;

namespace BT.Editor
{
    public class BehaviorTreeStoryEditor : NodeEditor
    {
        public enum EditMode
        {
            Property,
            SkillDetail,
        }

        public static BehaviorTreeStoryEditor instance;

        private BehaviourTreeData mBehaviourTreeData;
        private SkillItemData _mCurSkillItemData;
        private EditMode mEditMode;

        List<NodeType> mCompositeTypeList = new List<NodeType>();//组合节点
        List<NodeType> mDecoratorTypeList = new List<NodeType>();//修饰节点
        List<NodeType> mConditionTypeList = new List<NodeType>();//条件节点
        List<NodeType> mActionTypeList = new List<NodeType>();//行为节点

        public struct NodeType
        {
            public Type type;
            public int index;
            public string name;
            public string nodeTypeName;
            public string describe;
        }

        public EditMode editMode
        {
            get { return mEditMode; }
            set { mEditMode = value; }
        }

        public SkillBehaviourItem CurSkillItem
        {
            get;
            set;
        }

        public SkillItemData CurSkillItemData
        {
            get { return _mCurSkillItemData; }
            set
            {
                _mCurSkillItemData = value;

                if (_mCurSkillItemData != null)
                {
                    for (int i = 0; i < _mCurSkillItemData.NodeList.Count; i++)
                    {
                        BaseNodeDesigner node = (BaseNodeDesigner)_mCurSkillItemData.NodeList[i];
                        if (node is BaseCompositeNodeDesigner)
                        {
                            BaseCompositeNodeDesigner compositeNodeDesigner = node as BaseCompositeNodeDesigner;
                            if (compositeNodeDesigner.TransitionList.Count > 0)
                            {
                                for (int j = 0; j < compositeNodeDesigner.TransitionList.Count; j++)
                                {
                                    Transition transition = compositeNodeDesigner.TransitionList[j];
                                    BaseNodeDesigner fromNode = _mCurSkillItemData.FindNode(transition.From);
                                    BaseNodeDesigner toNode = _mCurSkillItemData.FindNode(transition.To);
                                    transition.Set(toNode, fromNode);
                                }
                            }
                        }
                    }

                    CenterView();

                    m_Selection.Clear();
                    selectedTransition = null;
                }
            }
        }

        public BehaviourTreeData Store
        {
            get
            {
                return this.mBehaviourTreeData;
            }
            set
            {
                this.mBehaviourTreeData = value;
            }
        }

        private List<BaseNodeDesigner> m_Selection = new List<BaseNodeDesigner>();

        public static List<BaseNodeDesigner> SelectedNodes
        {
            get
            {
                if (BehaviorTreeStoryEditor.instance != null)
                {
                    return BehaviorTreeStoryEditor.instance.m_Selection;
                }
                return null;
            }
        }

        private bool centerView;
        private Vector2 selectionStartPosition;
        private SelectionMode selectionMode;
        private BaseNodeDesigner fromNode;
        private Rect nodeListRect;
        private Rect propertyRect;
        private Rect preferencesRect;
        private Rect shortcutRect;
        private StoryMainToolbar mainToolbar;
        private ShortcutEditor shortcutEditor;
        private StoryNodeListEditor nodeListEditor;
        private StoryPropertyEditor propertyEditor;
        private Transition selectedTransition;

        public static Transition SelectedTransition
        {
            get
            {
                if (BehaviorTreeStoryEditor.instance == null)
                {
                    return null;
                }
                return BehaviorTreeStoryEditor.instance.selectedTransition;
            }
        }

        public static BehaviorTreeStoryEditor ShowWindow()
        {
            BehaviorTreeStoryEditor window = EditorWindow.GetWindow<BehaviorTreeStoryEditor>("StoryEditor");
            return window;
        }

        private void OnDestroy()
        {
            Selection.activeObject = null;
        }

        protected override void OnEnable()
        {
            base.OnEnable();
            BehaviorTreeStoryEditor.instance = this;
            InitNodeType();
            if (mainToolbar == null)
                mainToolbar = new StoryMainToolbar();
            mainToolbar.OnEnable();

            if (shortcutEditor == null)
                shortcutEditor = new ShortcutEditor();

            if (nodeListEditor == null)
                nodeListEditor = new StoryNodeListEditor();

            nodeListEditor.OnEnable();

            if (propertyEditor == null)
                propertyEditor = new StoryPropertyEditor();
            
            propertyEditor.OnEnable();

            centerView = true;
            //EditorApplication.playmodeStateChanged += OnPlayModeStateChanged;
            EditorApplication.playModeStateChanged += OnPlayModeStateChanged;

            
        }

        public void InitNodeType()
        {
            Assembly assembly = this.GetType().Assembly;

            mCompositeTypeList.Clear();//组合节点
            mDecoratorTypeList.Clear();//修饰节点
            mConditionTypeList.Clear();//条件节点
            mActionTypeList.Clear();//行为节点

            foreach (Type type in assembly.GetTypes())
            {
                object[] rootAttributes = type.GetCustomAttributes(typeof(RootAttribute), false);
                object[] compositeAttributes = type.GetCustomAttributes(typeof(CompositeAttribute), false);
                object[] decoratorAttributes = type.GetCustomAttributes(typeof(DecoratorAttribute), false);
                object[] conditionAttributes = type.GetCustomAttributes(typeof(ConditionAttribute), false);
                object[] actionAttributes = type.GetCustomAttributes(typeof(ActionAttribute), false);

                //组合节点
                if (compositeAttributes.Length > 0)
                {
                    CompositeAttribute attribute = compositeAttributes[0] as CompositeAttribute;
                    if ((attribute.UseFlag & (int)(EditorType.Story)) !=  0)
                    {
                        NodeType nodeType = new NodeType();
                        nodeType.type = type;
                        nodeType.index = attribute.Index;
                        nodeType.name = attribute.Name;
                        nodeType.describe = attribute.Desc;
                        mCompositeTypeList.Add(nodeType);
                    }

                }

                //修饰节点
                if (decoratorAttributes.Length > 0)
                {
                    DecoratorAttribute attribute = decoratorAttributes[0] as DecoratorAttribute;
                    if ((attribute.UseFlag & (int)(EditorType.Story)) != 0)
                    {

                        NodeType nodeType = new NodeType();
                        nodeType.type = type;
                        nodeType.index = attribute.Index;
                        nodeType.name = attribute.Name;
                        nodeType.describe = attribute.Desc;
                        mDecoratorTypeList.Add(nodeType);
                    }
                }

                //条件节点
                if (conditionAttributes.Length > 0)
                {
                    ConditionAttribute attribute = conditionAttributes[0] as ConditionAttribute;
                    if ((attribute.UseFlag & (int)(EditorType.Story)) != 0)
                    {
                        NodeType nodeType = new NodeType();
                        nodeType.type = type;
                        nodeType.index = attribute.Index;
                        nodeType.name = attribute.Name;
                        nodeType.describe = attribute.Desc;
                        mConditionTypeList.Add(nodeType);
                    }
                }

                //行为节点
                if (actionAttributes.Length > 0)
                {
                    ActionAttribute attribute = actionAttributes[0] as ActionAttribute;
                    if ((attribute.UseFlag & (int)(EditorType.Story)) != 0)
                    {
                        NodeType nodeType = new NodeType();
                        nodeType.type = type;
                        nodeType.index = attribute.Index;
                        nodeType.name = attribute.Name;
                        nodeType.describe = attribute.Desc;
                        mActionTypeList.Add(nodeType);
                    }
                }
            }

            //排序
            mCompositeTypeList.Sort(delegate (NodeType t1, NodeType t2) { return t1.index.CompareTo(t1.index); });
            mDecoratorTypeList.Sort(delegate (NodeType t1, NodeType t2) { return t1.index.CompareTo(t1.index); });
            mConditionTypeList.Sort(delegate (NodeType t1, NodeType t2) { return t1.index.CompareTo(t1.index); });
            mActionTypeList.Sort(delegate (NodeType t1, NodeType t2) { return t1.index.CompareTo(t1.index); });
        }


        private void OnPlayModeStateChanged(PlayModeStateChange state)
        {
        }

        private void Update()
        {
        }

        protected override void OnGUI()
        {
            GetCanvasSize();

            mainToolbar.OnGUI();

            GUILayout.BeginHorizontal();
            {
                GUILayout.BeginHorizontal(GUILayout.Width(nodeListRect.width));
                {
                    GUILayout.BeginVertical();
                    nodeListEditor.DoGUI(nodeListRect);
                    GUILayout.EndVertical();

                    GUILayout.BeginArea(propertyRect);
                    {
                        GUILayout.BeginHorizontal(GUILayout.Width(propertyRect.width));
                        {
                            GUILayout.BeginVertical();
                            propertyEditor.DoGUI(propertyRect);
                            GUILayout.EndVertical();
                        }
                        GUILayout.EndHorizontal();
                    }
                    GUILayout.EndArea();
                }
                GUILayout.EndHorizontal();

                GUILayout.FlexibleSpace();

                GUILayout.BeginHorizontal();
                {

                    EventType eventType = FsmEditorUtility.ReserveEvent(nodeListRect, propertyRect);

                    ZoomableArea.Begin(new Rect(nodeListRect.width, 0f, scaledCanvasSize.width, scaledCanvasSize.height + 21), scale, IsDocked);
                    Begin();

                    shortcutEditor.HandleKeyEvents();

                    if (_mCurSkillItemData != null)
                    {
                        DoNodes();
                    }
                    else
                    {
                        ZoomableArea.End();
                    }
                    End();

                    FsmEditorUtility.ReleaseEvent(eventType);

                    //先处理事件被吞的问题
                    if ((preferencesRect.Contains(Event.current.mousePosition) && (eventType == EventType.MouseDown || eventType == EventType.ScrollWheel)))
                    {
                        Event.current.type = eventType;
                    }

                    //preferencesRect.x += 150;
                    PreferencesEditor.DoGUI(preferencesRect);
                    //shortcutEditor.DoGUI(shortcutRect);
                    if (centerView)
                    {
                        CenterView();
                        centerView = false;
                    }

                    GUI.Label(new Rect(5, 20, 300, 200), "Right click to create a Node.", BehaviorTreeEditorStyles.instructionLabel);
                     //Event ev = Event.current;

                    //if (SelectedNodes.Count == 1 && ev.rawType == EventType.KeyDown && ev.keyCode == KeyCode.Delete && BehaviorTreeStoryEditor.SelectedTransition != null && EditorUtility.DisplayDialog("Delete selected transition?", BehaviorTreeStoryEditor.SelectedTransition.FromNode.Name + " -> " + BehaviorTreeStoryEditor.SelectedTransition.ToNode.Name + "\r\n\r\nYou cannot undo this action.", "Delete", "Cancel"))
                    //{
                    //BaseNodeDesigner Node = SelectedTransition.FromNode;
                    //Node.Transitions = ArrayUtility.Remove(Node.Transitions, BehaviorTreeStoryEditor.SelectedTransition);
                    //FsmEditorUtility.DestroyImmediate(BehaviorTreeStoryEditor.SelectedTransition);
                    ////ErrorChecker.CheckForErrors();
                    //EditorUtility.SetDirty(Node);
                    //}
                }
                GUILayout.EndHorizontal();


                // GUILayout.FlexibleSpace();

                // GUI.Label(new Rect(5, 20, 200, 100), "Right click to create a Node.", BehaviorTreeEditorStyles.instructionLabel);

            }
            GUILayout.EndHorizontal();
        }

        protected override Rect GetCanvasSize()
        {
            
            shortcutRect = new Rect(canvasSize.width - 250, 17, 250, canvasSize.height - 17);
            nodeListRect = new Rect(0, 18, 320, canvasSize.height);

            // Rect result = new Rect(0, 17, Position.width - nodeListRect.width, Position.height);

            preferencesRect = PreferencesEditor.GetBool(Preference.ShowPreference) ? new Rect(0, 40f, 200f, PreferencesEditor.GetHeight()) : new Rect();
            propertyRect = new Rect(position.width -  320, 18, 320, canvasSize.height);

            return new Rect(0, 17, position.width - nodeListRect.width - propertyRect.width, position.height);
        }

        private void DoNodeEvents()
        {
            if (currentEvent == null || currentEvent.button != 0)
            {
                return;
            }
            SelectNodes();
            DragNodes();
        }

        private void SelectNodes()
        {
            int controlID = GUIUtility.GetControlID(FocusType.Passive);

            // LogMgr.Instance.Log("SelectNodes controlID", controlID, currentEvent.rawType);
            switch (currentEvent.rawType)
            {
                case EventType.MouseDown:
                    GUIUtility.hotControl = controlID;
                    selectionStartPosition = mousePosition;
                    LogMgr.Instance.Log("MouseDown", selectionStartPosition);
                    BaseNodeDesigner node = MouseOverNode();
                    Transition transition = MouseOverTransition();
                    if (transition != null && node == null)
                    {
                        this.m_Selection.Clear();
                        this.m_Selection.Add(transition.FromNode);
                        UpdateUnitySelection();
                        SelectTransition(transition);
                        GUIUtility.hotControl = 0;
                        GUIUtility.keyboardControl = 0;
                        Event.current.Use();
                        return;
                    }
                    if (node != null)
                    {
                        if (!SelectedNodes.Contains(node))
                        {
                            SelectTransition(null);
                        }
                        if (fromNode != null)
                        {
                            AddTransition(fromNode, node);
                            fromNode = null;
                            GUIUtility.hotControl = 0;
                            GUIUtility.keyboardControl = 0;
                            return;
                        }

                        //if (Node.GetType() == typeof(StateMachine) && currentEvent.clickCount == 2)
                        //{
                        //    //SelectStateMachine((StateMachine)Node);
                        //}
                        //else
                        {
                            if (EditorGUI.actionKey || currentEvent.shift)
                            {
                                if (!this.m_Selection.Contains(node))
                                {
                                    this.m_Selection.Add(node);
                                }
                                else
                                {
                                    this.m_Selection.Remove(node);
                                }
                            }
                            else if (!this.m_Selection.Contains(node))
                            {
                                this.m_Selection.Clear();
                                this.m_Selection.Add(node);
                            }
                        }

                        GUIUtility.hotControl = 0;
                        GUIUtility.keyboardControl = 0;
                        UpdateUnitySelection();
                        return;
                    }
                    fromNode = null;
                    selectionMode = SelectionMode.Pick;
                    if (!EditorGUI.actionKey && !currentEvent.shift)
                    {
                        this.m_Selection.Clear();
                        SelectTransition(null);
                        UpdateUnitySelection();

                    }
                    currentEvent.Use();
                    break;
                case EventType.MouseUp:
                    if (GUIUtility.hotControl == controlID || selectionMode == SelectionMode.Rect)
                    {
                        LogMgr.Instance.Log("MouseUp", selectionStartPosition);
                        // this.CurSkillItemData = null;
                        // this.CurSkillItem = null;
                        if (selectionMode != SelectionMode.Rect)
                        {
                            this.m_Selection.Clear();
                        }
                        selectionMode = SelectionMode.None;
                        GUIUtility.hotControl = 0;
                        if (currentEvent != null)
                            currentEvent.Use();
                    }
                    break;
                case EventType.MouseDrag:
                    if (GUIUtility.hotControl == controlID && !EditorGUI.actionKey && !currentEvent.shift && (selectionMode == SelectionMode.Pick || selectionMode == SelectionMode.Rect))
                    {
                        // LogMgr.Instance.Log("MouseDrag", selectionStartPosition);
                        selectionMode = SelectionMode.Rect;
                        currentEvent.Use();
                    }
                    break;
                case EventType.Repaint:
                    // LogMgr.Instance.Log("Repaint", GUIUtility.hotControl == controlID, GUIUtility.hotControl, controlID, selectionMode == SelectionMode.Rect);
                    if (GUIUtility.hotControl == controlID || selectionMode == SelectionMode.Rect)
                    {
                        SelectNodesInRect(FromToRect(selectionStartPosition, mousePosition));
                        BehaviorTreeEditorStyles.selectionRect.Draw(FromToRect(selectionStartPosition, mousePosition), false, false, false, false);
                    }
                    break;
            }
        }

        private void DragNodes()
        {
            int controlID = GUIUtility.GetControlID(FocusType.Passive);
            // LogMgr.Instance.Log("DragNodes controlID", controlID);

            switch (currentEvent.rawType)
            {
                case EventType.MouseDown:
                    GUIUtility.hotControl = controlID;
                    currentEvent.Use();
                    break;
                case EventType.MouseUp:
                    if (GUIUtility.hotControl == controlID)
                    {
                        GUIUtility.hotControl = 0;
                        currentEvent.Use();
                    }
                    break;
                case EventType.MouseDrag:
                    if (GUIUtility.hotControl == controlID)
                    {
                        for (int i = 0; i < m_Selection.Count; i++)
                        {
                            BaseNodeDesigner node = m_Selection[i];
                            node.Position.position += currentEvent.delta;
                        }
                        currentEvent.Use();
                    }
                    break;
                case EventType.Repaint:
                    if (GUIUtility.hotControl == controlID)
                    {
                        AutoPanNodes(1.5f);
                    }
                    break;
            }
        }

        private void AutoPanNodes(float speed)
        {
            Vector2 delta = Vector2.zero;
            if (mousePosition.x > scaledCanvasSize.width + scrollPosition.x - 50f)
            {
                delta.x += speed;
            }

            if ((mousePosition.x < scrollPosition.x + 50f) && scrollPosition.x > 0f)
            {
                delta.x -= speed;
            }

            if (mousePosition.y > scaledCanvasSize.height + scrollPosition.y - 50f)
            {
                delta.y += speed;
            }

            if ((mousePosition.y < scrollPosition.y + 50f) && scrollPosition.y > 0f)
            {
                delta.y -= speed;
            }

            if (delta != Vector2.zero)
            {

                for (int i = 0; i < m_Selection.Count; i++)
                {
                    BaseNodeDesigner node = m_Selection[i];
                    node.Position.position += delta;
                }
                UpdateScrollPosition(scrollPosition + delta);
                Repaint();
            }
        }

        private void DoNodes()
        {
            DoTransitions();
            DoChildIndex();

            if (_mCurSkillItemData.NodeList.Count > 0)
            {
                for (int i = 0; i < _mCurSkillItemData.NodeList.Count; i++)
                {
                    BaseNodeDesigner node = _mCurSkillItemData.NodeList[i];
                    DoNode(node, false);
                }
            }

            if (m_Selection.Count > 0)
            {
                for (int i = 0; i < m_Selection.Count; i++)
                {
                    BaseNodeDesigner node = m_Selection[i];
                    DoNode(node, true);
                }
            }

            DoNodeEvents();
            ZoomableArea.End();
            NodeContextMenu();
        }

        private void DoNode(BaseNodeDesigner node, bool on)
        {
            if (on)
            {
                int i = 0;
            }
            GUIStyle style = BehaviorTreeEditorStyles.GetNodeStyleForStory(node, on);

            GUI.Box(node.Position, node.Name + node.NameAdds, style);

            if (PreferencesEditor.GetBool(Preference.ShowNodeDescription))
            {
                GUILayout.BeginArea(new Rect(node.Position.x, node.Position.y + node.Position.height, node.Position.width, 500));
                GUILayout.Label(node.Desc, BehaviorTreeEditorStyles.wrappedLabel);
                GUILayout.EndArea();
            }
        }

        private void DoTransitions()
        {
            if (fromNode != null)
            {
                DrawConnection(fromNode.Position.center, mousePosition, Color.green, 1, false);
                Repaint();
            }

            for (int i = 0; i < _mCurSkillItemData.NodeList.Count; i++)
            {
                BaseNodeDesigner node = _mCurSkillItemData.NodeList[i];
                if (node is BaseCompositeNodeDesigner)
                {

                    BaseCompositeNodeDesigner compositeNode = (BaseCompositeNodeDesigner)node;

                    if (PreferencesEditor.GetBool(Preference.SortByY))
                    {
                        compositeNode.TransitionList.Sort(delegate (Transition t1, Transition t2) { return t1.ToNode.Position.y.CompareTo(t2.ToNode.Position.y); });
                    }


                    for (int j = 0; j < compositeNode.TransitionList.Count; j++)
                    {
                        Transition transition = compositeNode.TransitionList[j];
                        DoTransition(transition);
                    }
                }
            }
        }

        private void DoTransition(Transition trnansition)
        {
            BaseNodeDesigner toNode = trnansition.ToNode;
            BaseNodeDesigner fromNode = trnansition.FromNode;
            if (toNode != null && fromNode != null)
            {
                Color color = trnansition == BehaviorTreeStoryEditor.SelectedTransition ? Color.cyan : Color.white;
                DrawConnection(fromNode.Position.center, toNode.Position.center, color, 1, false);
            }
        }

        private void DoChildIndex()
        {

            if (PreferencesEditor.GetBool(Preference.ShowChildIndex))
            {
                for (int i = 0; i < _mCurSkillItemData.NodeList.Count; i++)
                {
                    BaseNodeDesigner node = _mCurSkillItemData.NodeList[i];
                    if (node is BaseCompositeNodeDesigner)
                    {
                        BaseCompositeNodeDesigner compositeNode = (BaseCompositeNodeDesigner)node;
                        if (compositeNode.TransitionList.Count > 1)
                        {
                            for (int j = 0; j < compositeNode.TransitionList.Count; j++)
                            {
                                Transition transition = compositeNode.TransitionList[j];
                                Vector3 start = transition.FromNode.Position.center;
                                Vector3 end = transition.ToNode.Position.center;

                                Vector3 vector3 = (end + start) * 0.5f;
                                GUI.Label(new Rect(vector3.x, vector3.y, 0, 0), j.ToString(), BehaviorTreeEditorStyles.instructionLabel);
                            }
                        }
                    }
                }
            }
        }

        private void AddTransition(BaseNodeDesigner fromNode, BaseNodeDesigner toNode)
        {
            if (fromNode == null || toNode == null)
            {
                return;
            }

            //子节点不能指向父节点
            if (fromNode.parent == toNode)
                return;

            //节点只有拥有一个父节点
            if (toNode.parent != null)
                return;

            if (fromNode is BaseActionNodeDesigner)
            {
                ShowNotification(FsmContent.actionNodeAddTips);
                return;
            }

            if (fromNode is BaseDecoratorNodeDesigner)
            {
                BaseDecoratorNodeDesigner decoratorNodeDesigner = fromNode as BaseDecoratorNodeDesigner;
                if (decoratorNodeDesigner.TransitionList.Count == 1)
                {
                    ShowNotification(FsmContent.decoratorNodeAddTips);
                    return;
                }
            }

            if (fromNode is BaseCompositeNodeDesigner)
            {
                BaseCompositeNodeDesigner compositeNodeDesigner = fromNode as BaseCompositeNodeDesigner;
                //检测toNode节点是否已经添加了
                for (int i = 0; i < compositeNodeDesigner.TransitionList.Count; i++)
                {
                    Transition transition = compositeNodeDesigner.TransitionList[i];
                    if (transition != null)
                    {
                        if (transition.ToNode == toNode)
                            return;
                    }
                }

                //子节点不能指向父节点
                if (toNode is BaseCompositeNodeDesigner)
                {
                    BaseCompositeNodeDesigner tempNode = toNode as BaseCompositeNodeDesigner;
                    if (tempNode.TransitionList.Count > 0)
                    {
                        for (int i = 0; i < tempNode.TransitionList.Count; i++)
                        {
                            Transition tansition = tempNode.TransitionList[i];
                            if (tansition != null)
                            {
                                if (tansition.ToNode == fromNode)
                                    return;
                            }
                        }
                    }
                }

                compositeNodeDesigner.AddNode(toNode);
            }
        }

        protected override void CanvasContextMenu()
        {
            if (currentEvent.type != EventType.MouseDown || currentEvent.button != 1 || currentEvent.clickCount != 1)
            {
                return;
            }

            if (CurSkillItemData == null)
                return;

            GenericMenu canvasMenu = new GenericMenu();

            for (int i = 0; i < mCompositeTypeList.Count; i++)
            {
                NodeType nodeType = mCompositeTypeList[i];

                canvasMenu.AddItem(new GUIContent("组合节点/" + nodeType.name), false, delegate ()
                {
                    BaseCompositeNodeDesigner compositeNodeDesigner = (BaseCompositeNodeDesigner)BehaviorTreeStoryUtility.AddNode(nodeType.type, mousePosition);
                    compositeNodeDesigner.Id = _mCurSkillItemData.GenNodeID();
                    compositeNodeDesigner.Name = nodeType.name;
                    compositeNodeDesigner.Desc = nodeType.describe;
                    _mCurSkillItemData.AddNode(compositeNodeDesigner);
                });
            }

            for (int i = 0; i < mDecoratorTypeList.Count; i++)
            {
                NodeType nodeType = mDecoratorTypeList[i];

                canvasMenu.AddItem(new GUIContent("修饰节点/" + nodeType.name), false, delegate ()
                {
                    BaseDecoratorNodeDesigner decoratorNodeDesigner = (BaseDecoratorNodeDesigner)BehaviorTreeStoryUtility.AddNode(nodeType.type, mousePosition);
                    decoratorNodeDesigner.Id = _mCurSkillItemData.GenNodeID();
                    decoratorNodeDesigner.Name = nodeType.name;
                    decoratorNodeDesigner.Desc = nodeType.describe;
                    _mCurSkillItemData.AddNode(decoratorNodeDesigner);
                });
            }

            for (int i = 0; i < mConditionTypeList.Count; i++)
            {
                NodeType nodeType = mConditionTypeList[i];

                canvasMenu.AddItem(new GUIContent("条件节点/" + nodeType.name), false, delegate ()
                {
                    BaseCondictionNodeDesigner condictionNodeDesigner = (BaseCondictionNodeDesigner)BehaviorTreeStoryUtility.AddNode(nodeType.type, mousePosition);
                    condictionNodeDesigner.Id = _mCurSkillItemData.GenNodeID();
                    condictionNodeDesigner.Name = nodeType.name;
                    condictionNodeDesigner.Desc = nodeType.describe;
                    _mCurSkillItemData.AddNode(condictionNodeDesigner);
                });
            }

            for (int i = 0; i < mActionTypeList.Count; i++)
            {
                NodeType nodeType = mActionTypeList[i];

                canvasMenu.AddItem(new GUIContent("行为节点/" + nodeType.name), false, delegate ()
                {
                    BaseActionNodeDesigner actionNodeDesigner = (BaseActionNodeDesigner)BehaviorTreeStoryUtility.AddNode(nodeType.type, mousePosition);
                    actionNodeDesigner.Id = _mCurSkillItemData.GenNodeID();
                    actionNodeDesigner.Name = nodeType.name;
                    actionNodeDesigner.Desc = nodeType.describe;
                    _mCurSkillItemData.AddNode(actionNodeDesigner);
                });
            }

            if (!string.IsNullOrEmpty(Pasteboard.copyNodeBuffer))
            {
                canvasMenu.AddSeparator("");

                canvasMenu.AddItem(FsmContent.paste, false, delegate ()
                {
                    CopyNode paste = (CopyNode)PropertySerializer.StringToObject(Pasteboard.copyNodeBuffer, typeof(CopyNode));
                    CopyNode.FreshTransition(paste);
                    BehaviorTreeStoryUtility.AddNode(CurSkillItemData, paste.copyNode);

                    Vector2 offset = mousePosition - new Vector2(paste.copyNode.Position.x, paste.copyNode.Position.y);
                    BehaviorTreeStoryUtility.SetNodePosition(paste.copyNode, offset);

                });
            }

            if (Pasteboard.ExistCopySkill())
            {
                canvasMenu.AddSeparator("");

                canvasMenu.AddItem(FsmContent.pasteFromDisc, false, delegate ()
                {
                    string content = Pasteboard.GetSkillFromDisc();

                    if (!string.IsNullOrEmpty(content))
                    {
                        try
                        {
                            CopyNode paste = (CopyNode)PropertySerializer.StringToObject(content, typeof(CopyNode));
                            CopyNode.FreshTransition(paste);
                            BehaviorTreeStoryUtility.AddNode(CurSkillItemData, paste.copyNode);

                            Vector2 offset = mousePosition - new Vector2(paste.copyNode.Position.x, paste.copyNode.Position.y);
                            BehaviorTreeStoryUtility.SetNodePosition(paste.copyNode, offset);
                            Pasteboard.DeleteCopySkill();
                        }
                        catch (Exception)
                        {
                            ShowNotification("从磁盘粘贴失败！");
                        }
                    }

                });
            }

            //删除选中节点
            if (SelectedNodes.Count > 0)
            {
                canvasMenu.AddSeparator("");

                canvasMenu.AddItem(FsmContent.deleteStr, false, delegate ()
                {
                    for (int i = 0; i < SelectedNodes.Count; i++)
                    {
                        BaseNodeDesigner tempNode = SelectedNodes[i];
                        BehaviorTreeStoryUtility.DeleteNode(_mCurSkillItemData, tempNode);
                    }

                    SelectedNodes.Clear();
                });
            }


            canvasMenu.ShowAsContext();
        }


        private void NodeContextMenu()
        {
            if (currentEvent == null || currentEvent.type != EventType.MouseDown || currentEvent.button != 1 || currentEvent.clickCount != 1)
            {
                return;
            }

            BaseNodeDesigner node = MouseOverNode();
            if (node == null)
            {
                return;
            }
            GenericMenu nodeMenu = new GenericMenu();

            nodeMenu.AddItem(FsmContent.makeTransition, false, delegate ()
            {
                fromNode = node;
            });

            nodeMenu.AddItem(FsmContent.deleteStr, false, delegate ()
            {
                for (int i = 0; i < SelectedNodes.Count; i++)
                {
                    BaseNodeDesigner tempNode = SelectedNodes[i];
                    BehaviorTreeStoryUtility.DeleteNode(_mCurSkillItemData, tempNode);
                }

                SelectedNodes.Clear();
            });

            //改变子节点顺序
            if (node.parent != null && SelectedNodes.Count == 1)
            {
                if (node.parent is BaseCompositeNodeDesigner)
                {
                    BaseCompositeNodeDesigner baseCompositeNodeDesigner = node.parent as BaseCompositeNodeDesigner;
                    if (baseCompositeNodeDesigner.TransitionList.Count > 1)
                    {
                        int index = 0;
                        for (int i = 0; i < baseCompositeNodeDesigner.TransitionList.Count; i++)
                        {
                            Transition transition = baseCompositeNodeDesigner.TransitionList[i];
                            if (transition.ToNode == node)
                            {
                                index = i;
                                break;
                            }
                        }

                        //可以下移
                        if (index == 0)
                        {
                            nodeMenu.AddItem(FsmContent.moveDownStr, false, delegate ()
                            {
                                BehaviorTreeStoryUtility.ChangeNodeIndex(node, false);
                            });
                        }
                        //可上移
                        else if (index == baseCompositeNodeDesigner.TransitionList.Count - 1)
                        {
                            nodeMenu.AddItem(FsmContent.moveUpStr, false, delegate ()
                            {
                                BehaviorTreeStoryUtility.ChangeNodeIndex(node, true);
                            });
                        }
                        //上下皆可以
                        else
                        {
                            nodeMenu.AddItem(FsmContent.moveUpStr, false, delegate ()
                            {
                                BehaviorTreeStoryUtility.ChangeNodeIndex(node, true);
                            });

                            nodeMenu.AddItem(FsmContent.moveDownStr, false, delegate ()
                            {
                                BehaviorTreeStoryUtility.ChangeNodeIndex(node, false);
                            });
                        }


                    }
                }
            }

            nodeMenu.AddSeparator("");

            if (SelectedNodes.Count == 1)
            {
                nodeMenu.AddItem(FsmContent.copy, false, delegate ()
                {
                    CopyNode copyNode = BehaviorTreeStoryUtility.CopyNodeAndChilds(node);
                    Pasteboard.copyNodeBuffer = PropertySerializer.ObjectToString(copyNode);
                    Pasteboard.CopySkillToDisc(Pasteboard.copyNodeBuffer);
                });

                nodeMenu.AddItem(FsmContent.copyToDisc, false, delegate ()
                {
                    CopyNode copyNode = BehaviorTreeStoryUtility.CopyNodeAndChilds(node);
                    Pasteboard.copyNodeBuffer = PropertySerializer.ObjectToString(copyNode);
                    Pasteboard.CopySkillToDisc(Pasteboard.copyNodeBuffer);
                });
            }

            nodeMenu.ShowAsContext();
            Event.current.Use();
        }

        protected override void TransitionContextMenu()
        {
            if (currentEvent.button != 1 || currentEvent.clickCount != 1 || selectedTransition == null)
                return;

            GenericMenu transitionMenu = new GenericMenu();
            transitionMenu.AddItem(FsmContent.deleteStr, false, delegate ()
            {
                BaseCompositeNodeDesigner compositeNodeDesigner = selectedTransition.FromNode as BaseCompositeNodeDesigner;
                for (int i = 0; i < compositeNodeDesigner.TransitionList.Count; i++)
                {
                    Transition transition = compositeNodeDesigner.TransitionList[i];
                    if (transition.FromNode == selectedTransition.FromNode && transition.ToNode == selectedTransition.ToNode)
                    {
                        compositeNodeDesigner.TransitionList.RemoveAt(i);
                        transition.ToNode.parent = null;
                        selectedTransition = null;
                        break;
                    }
                }

            });

            transitionMenu.ShowAsContext();
        }

        private BaseNodeDesigner MouseOverNode()
        {
            for (int i = 0; i < _mCurSkillItemData.NodeList.Count; i++)
            {
                BaseNodeDesigner node = _mCurSkillItemData.NodeList[i];
                if (node.Position.Contains(mousePosition))
                {
                    return node;
                }
            }
            return null;
        }

        private Transition MouseOverTransition()
        {
            for (int i = 0; i < _mCurSkillItemData.NodeList.Count; i++)
            {
                BaseNodeDesigner node = (BaseNodeDesigner)_mCurSkillItemData.NodeList[i];
                if (node is BaseCompositeNodeDesigner)
                {
                    BaseCompositeNodeDesigner compositeNodeDesigner = node as BaseCompositeNodeDesigner;
                    for (int j = 0; j < compositeNodeDesigner.TransitionList.Count; j++)
                    {
                        Transition transition = compositeNodeDesigner.TransitionList[j];
                        if (transition != null)
                        {
                            Vector3 start = transition.FromNode.Position.center;
                            Vector3 end = transition.ToNode.Position.center;
                            Vector3 cross = Vector3.Cross((start - end).normalized, Vector3.forward);
                            if (HandleUtility.DistanceToLine(start, end) < 3f)
                            {
                                return transition;
                            }
                        }
                    }
                }
            }

            return null;
        }

        private void SelectNodesInRect(Rect r)
        {
            for (int i = 0; i < _mCurSkillItemData.NodeList.Count; i++)
            {
                BaseNodeDesigner node = _mCurSkillItemData.NodeList[i];
                Rect rect = node.Position;
                if (rect.xMax < r.x || rect.x > r.xMax || rect.yMax < r.y || rect.y > r.yMax)
                {
                    m_Selection.Remove(node);
                    continue;
                }
                if (!m_Selection.Contains(node))
                {
                    m_Selection.Add(node);
                }
            }
            UpdateUnitySelection();
        }

        private Rect FromToRect(Vector2 start, Vector2 end)
        {
            Rect rect = new Rect(start.x, start.y, end.x - start.x, end.y - start.y);
            if (rect.width < 0f)
            {
                rect.x = rect.x + rect.width;
                rect.width = -rect.width;
            }
            if (rect.height < 0f)
            {
                rect.y = rect.y + rect.height;
                rect.height = -rect.height;
            }
            return rect;
        }

        private void UpdateUnitySelection()
        {
            //Selection.objects = selection1.ToArray();
        }

        public void Fresh()
        {
            nodeListEditor.Fresh();
        }

        public void ToggleSelection()
        {
            if (m_Selection.Count == _mCurSkillItemData.NodeList.Count)
            {
                m_Selection.Clear();
            }
            else
            {
                m_Selection.Clear();
                m_Selection.AddRange(_mCurSkillItemData.NodeList);
            }
            UpdateUnitySelection();
        }

        public static void SelectTransition(Transition transition)
        {
            if (BehaviorTreeStoryEditor.instance == null || BehaviorTreeStoryEditor.SelectedTransition == transition)
            {
                return;
            }
            BehaviorTreeStoryEditor.instance.selectedTransition = transition;
            BehaviorTreeStoryEditor.instance.Repaint();
        }

        public void CenterView()
        {
            Vector2 center = Vector2.zero;
            if (_mCurSkillItemData != null && _mCurSkillItemData.NodeList.Count > 0)
            {
                for (int i = 0; i < _mCurSkillItemData.NodeList.Count; i++)
                {
                    BaseNodeDesigner node = _mCurSkillItemData.NodeList[i];
                    center += new Vector2(node.Position.center.x - scaledCanvasSize.width * 0.5f, node.Position.center.y - scaledCanvasSize.height * 0.5f);
                }
                center /= _mCurSkillItemData.NodeList.Count;
            }
            else
            {
                center = NodeEditor.Center;
            }
            UpdateScrollPosition(center);
            Repaint();
        }

        //保存
        public bool Save()
        {
            if (nodeListEditor != null)
                return nodeListEditor.Save();
            return false;
        }

        public void ShowNotification(string showStr)
        {
            ShowNotification(new GUIContent(showStr));
        }

        public static void RepaintAll()
        {
            if (BehaviorTreeStoryEditor.instance != null)
            {
                BehaviorTreeStoryEditor.instance.Repaint();
            }
        }

        public bool IsDocked
        {
            get
            {
                BindingFlags fullBinding = BindingFlags.Public | BindingFlags.NonPublic | BindingFlags.Instance | BindingFlags.Static;
                MethodInfo isDockedMethod = typeof(EditorWindow).GetProperty("docked", fullBinding).GetGetMethod(true);
                return (bool)isDockedMethod.Invoke(this, null);
            }
        }

        public enum SelectionMode
        {
            None,
            Pick,
            Rect,
        }
    }
}
