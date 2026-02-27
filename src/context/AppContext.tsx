import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 对照 development.md 2.3 存储模型 & PRD.md 演示数据

export interface Task {
  id: string;
  source: string; // 如 "微信", "钉钉"
  content: string;
  deadline: string; // ISO 8601 格式
  isCompleted: boolean;
}

export interface SourceDefinition {
  name: string;
  color: string;
}

export interface UserSettings {
  username: string;
  avatar: string;
  customSources: SourceDefinition[];
  homeDisplaySources: string[];
  isLoggedIn: boolean;
}

interface AppContextValue {
  tasks: Task[];
  userSettings: UserSettings;
  sources: SourceDefinition[];
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, partial: Partial<Task>) => void;
  removeTask: (id: string) => void;
  updateUserSettings: (partial: Partial<UserSettings>) => void;
  isHydrated: boolean;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const TASKS_KEY = '@xin_chao/tasks';
const SETTINGS_KEY = '@xin_chao/user_settings';

const initialSources: SourceDefinition[] = [
  { name: '钉钉', color: '#2E7D32' },
  { name: '飞书', color: '#1565C0' },
  { name: '微信', color: '#1AAD19' },
  { name: 'QQ', color: '#1976D2' },
  { name: '其他', color: '#9E9E9E' },
];

const initialUserSettings: UserSettings = {
  username: '某某用户',
  avatar: '',
  customSources: initialSources,
  homeDisplaySources: initialSources.map((s) => s.name),
  isLoggedIn: false,
};

// 参考 PRD.md 5. 预置演示数据（10 条，年份 2026）
const seedTasks: Task[] = [
  {
    id: '1',
    source: '钉钉',
    content: '史纲口述史访谈在今天 19:00 前提交学在浙大。',
    deadline: '2026-02-23T19:00:00',
    isCompleted: false,
  },
  {
    id: '2',
    source: 'QQ',
    content: '机器人协会纳新题请在 5 月 1 日之前提交。',
    deadline: '2026-05-01T23:59:00',
    isCompleted: false,
  },
  {
    id: '3',
    source: '微信',
    content: '志愿活动证明表格请在 4 月 28 日前提交。',
    deadline: '2026-04-28T23:59:00',
    isCompleted: false,
  },
  {
    id: '4',
    source: '钉钉',
    content: '科研训练答辩论文请在今天 17:00 前交到老师邮箱。',
    deadline: '2026-02-23T17:00:00',
    isCompleted: false,
  },
  {
    id: '5',
    source: '飞书',
    content: '单位实习申请表请在今天 18:00 之前提交。',
    deadline: '2026-02-23T18:00:00',
    isCompleted: false,
  },
  {
    id: '6',
    source: '微信',
    content: '数学建模大赛缴费请在 4 月 20 日之前完成。',
    deadline: '2026-04-20T23:59:00',
    isCompleted: false,
  },
  {
    id: '7',
    source: '飞书',
    content: '周报提交，截止今天 20:00。',
    deadline: '2026-02-23T20:00:00',
    isCompleted: false,
  },
  {
    id: '8',
    source: '其他',
    content: '校园网续费，今天 23:59 到期。',
    deadline: '2026-02-23T23:59:00',
    isCompleted: false,
  },
  {
    id: '9',
    source: '钉钉',
    content: '体测数据确认，截止今天 21:00。',
    deadline: '2026-02-23T21:00:00',
    isCompleted: false,
  },
  {
    id: '10',
    source: '微信',
    content: '团日心得，5 月 4 日前提交。',
    deadline: '2026-05-04T23:59:00',
    isCompleted: false,
  },
];

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasksState] = useState<Task[]>([]);
  const [userSettings, setUserSettings] = useState<UserSettings>(initialUserSettings);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const hydrate = async () => {
      try {
        const [tasksJson, settingsJson] = await Promise.all([
          AsyncStorage.getItem(TASKS_KEY),
          AsyncStorage.getItem(SETTINGS_KEY),
        ]);

        if (tasksJson) {
          setTasksState(JSON.parse(tasksJson));
        } else {
          // 首次运行：写入 PRD.md 提供的 10 条演示数据
          setTasksState(seedTasks);
          await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(seedTasks));
        }

        if (settingsJson) {
          setUserSettings(JSON.parse(settingsJson));
        } else {
          await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(initialUserSettings));
        }
      } catch (e) {
        // 简单兜底：保留内存状态
        console.warn('Failed to hydrate from storage', e);
      } finally {
        setIsHydrated(true);
      }
    };

    hydrate();
  }, []);

  const persistTasks = async (next: Task[]) => {
    setTasksState(next);
    try {
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(next));
    } catch (e) {
      console.warn('Failed to persist tasks', e);
    }
  };

  const setTasks = (next: Task[]) => {
    void persistTasks(next);
  };

  const addTask = (task: Omit<Task, 'id'>) => {
    const id = Date.now().toString();
    const next = [...tasks, { ...task, id }];
    void persistTasks(next);
  };

  const updateTask = (id: string, partial: Partial<Task>) => {
    const next = tasks.map((t) => (t.id === id ? { ...t, ...partial } : t));
    void persistTasks(next);
  };

  const removeTask = (id: string) => {
    const next = tasks.filter((t) => t.id !== id);
    void persistTasks(next);
  };

  const updateUserSettings = (partial: Partial<UserSettings>) => {
    const next = { ...userSettings, ...partial };
    setUserSettings(next);
    AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next)).catch((e) => {
      console.warn('Failed to persist user settings', e);
    });
  };

  const value: AppContextValue = {
    tasks,
    userSettings,
    sources: userSettings.customSources,
    setTasks,
    addTask,
    updateTask,
    removeTask,
    updateUserSettings,
    isHydrated,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within AppContextProvider');
  }
  return ctx;
}

