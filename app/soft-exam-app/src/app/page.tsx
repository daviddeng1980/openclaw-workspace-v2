"use client";

import { useState, useEffect } from "react";
import { studyPlan, getCurrentDay, getDayTask, DayTask } from "@/data/studyPlan";

export default function Home() {
  const [currentDay, setCurrentDay] = useState(1);
  const [selectedTask, setSelectedTask] = useState<DayTask | null>(null);
  const [isStartExam, setIsStartExam] = useState(false);
  const [examAnswers, setExamAnswers] = useState<{ [key: number]: number }>({});
  const [showResult, setShowResult] = useState(false);
  const [startDate] = useState("2026-03-30");

  useEffect(() => {
    const day = getCurrentDay(startDate);
    setCurrentDay(day);
    const task = getDayTask(day);
    setSelectedTask(task || null);
  }, [startDate]);

  const phases = [
    { name: "第一阶段", subtitle: "高频考点", days: "1-15", color: "bg-red-500" },
    { name: "第二阶段", subtitle: "必考点", days: "16-35", color: "bg-yellow-500" },
    { name: "第三阶段", subtitle: "冲刺", days: "36-50", color: "bg-green-500" },
  ];

  const progress = (currentDay / 50) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* 头部 */}
      <header className="bg-indigo-600 text-white p-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold">🎯 软考高项 50天冲刺</h1>
          <p className="text-indigo-200 text-sm mt-1">信息系统项目管理师备考</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-6">
        {/* 进度卡片 */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">📊 学习进度</h2>
              <p className="text-gray-500">Day {currentDay} / 50</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-indigo-600">{Math.round(progress)}%</span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-400">
            <span>Day 1</span>
            <span>Day 50</span>
          </div>
        </div>

        {/* 今日任务 */}
        {selectedTask && !isStartExam && !showResult && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                今日任务
              </span>
              <span className="text-gray-500">⏱️ {selectedTask.duration}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Day {selectedTask.day}：{selectedTask.title}
            </h3>
            <p className="text-gray-600 mb-4">{selectedTask.content}</p>
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <h4 className="font-bold text-gray-700 mb-2">📚 核心考点：</h4>
              <ul className="space-y-2">
                {selectedTask.keyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-600">
                    <span className="text-indigo-500 mt-1">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => setIsStartExam(true)}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition"
            >
              开始今日练习 →
            </button>
          </div>
        )}

        {/* 做题模式 */}
        {isStartExam && !showResult && (
          <ExamMode
            day={currentDay}
            onFinish={(answers) => {
              setExamAnswers(answers);
              setShowResult(true);
              setIsStartExam(false);
            }}
            onBack={() => setIsStartExam(false)}
          />
        )}

        {/* 阶段概览 */}
        {!isStartExam && !showResult && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📅 学习阶段</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {phases.map((phase, idx) => (
                <div key={idx} className="border rounded-xl p-4 hover:shadow-md transition">
                  <div className={`${phase.color} text-white text-xs px-2 py-1 rounded-full inline-block mb-2`}>
                    {phase.name}
                  </div>
                  <h3 className="font-bold text-gray-700">{phase.subtitle}</h3>
                  <p className="text-sm text-gray-500">Day {phase.days}</p>
                  <div className="mt-3 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 flex-1 rounded-full ${
                          currentDay >= (idx * 15 + i * 3 + 1) ? "bg-indigo-600" : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 学习日历 */}
        {!isStartExam && !showResult && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📆 学习日历</h2>
            <div className="grid grid-cols-5 gap-2">
              {studyPlan.slice(0, 50).map((task) => (
                <button
                  key={task.day}
                  onClick={() => setSelectedTask(task)}
                  className={`p-2 rounded-lg text-xs transition ${
                    task.day === currentDay
                      ? "bg-indigo-600 text-white font-bold"
                      : task.day < currentDay
                      ? "bg-green-100 text-green-700 hover:bg-green-200"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  D{task.day}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 结果 */}
        {showResult && (
          <ResultCard
            answers={examAnswers}
            day={currentDay}
            onBack={() => setShowResult(false)}
          />
        )}
      </main>

      {/* 底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="max-w-4xl mx-auto flex justify-around py-2">
          <button className="flex flex-col items-center text-indigo-600">
            <span className="text-2xl">📚</span>
            <span className="text-xs">学习</span>
          </button>
          <button className="flex flex-col items-center text-gray-400">
            <span className="text-2xl">📝</span>
            <span className="text-xs">做题</span>
          </button>
          <button className="flex flex-col items-center text-gray-400">
            <span className="text-2xl">📊</span>
            <span className="text-xs">统计</span>
          </button>
          <button className="flex flex-col items-center text-gray-400">
            <span className="text-2xl">👤</span>
            <span className="text-xs">我的</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

// 做题模式组件
function ExamMode({ day, onFinish, onBack }: { day: number; onFinish: (answers: { [key: number]: number }) => void; onBack: () => void }) {
  const questions = [
    { id: 1, question: "项目立项阶段不包括以下哪个过程？", options: ["项目评估", "项目定义", "项目设计", "项目可行性研究"], answer: 2 },
    { id: 2, question: "在挣值分析中，CPI<1表示什么？", options: ["进度超前", "进度落后", "成本节约", "成本超支"], answer: 3 },
    { id: 3, question: "关键路径是项目中？", options: ["最短的路径", "最长的路径", "资源最多的路径", "成本最高的路径"], answer: 1 },
    { id: 4, question: "ITTO中的I指的是？", options: ["输入", "工具与技术", "输出", "项目章程"], answer: 0 },
    { id: 5, question: "项目收尾阶段的主要工作是？", options: ["项目启动", "项目规划", "合同收尾和行政收尾", "项目监控"], answer: 2 },
  ];

  const [answers, setAnswers] = useState<{ [key: number]: number }>({});

  const handleSelect = (qId: number, optionIdx: number) => {
    setAnswers({ ...answers, [qId]: optionIdx });
  };

  const correctCount = questions.filter(q => answers[q.id] === q.answer).length;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">📝 今日练习 - Day {day}</h2>
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700">← 返回</button>
      </div>
      <div className="space-y-6">
        {questions.map((q) => (
          <div key={q.id} className="border-b pb-4">
            <p className="font-medium text-gray-800 mb-3">
              <span className="text-indigo-600 mr-2">{q.id}.</span>
              {q.question}
            </p>
            <div className="grid grid-cols-1 gap-2">
              {q.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(q.id, idx)}
                  className={`text-left p-3 rounded-lg border transition ${
                    answers[q.id] === idx
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 hover:border-indigo-300"
                  }`}
                >
                  <span className={`mr-2 ${answers[q.id] === idx ? "text-indigo-600" : "text-gray-400"}`}>
                    {["A", "B", "C", "D"][idx]}
                  </span>
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => onFinish(answers)}
        className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition"
      >
        提交答案 ({Object.keys(answers).length}/{questions.length})
      </button>
    </div>
  );
}

// 结果卡片
function ResultCard({ answers, day, onBack }: { answers: { [key: number]: number }; day: number; onBack: () => void }) {
  const questions = [
    { id: 1, question: "项目立项阶段不包括以下哪个过程？", answer: 2 },
    { id: 2, question: "在挣值分析中，CPI<1表示什么？", answer: 3 },
    { id: 3, question: "关键路径是项目中？", answer: 1 },
    { id: 4, question: "ITTO中的I指的是？", answer: 0 },
    { id: 5, question: "项目收尾阶段的主要工作是？", answer: 2 },
  ];

  const correctCount = questions.filter(q => answers[q.id] === q.answer).length;
  const percentage = (correctCount / questions.length) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="text-center mb-6">
        <div className={`text-6xl font-bold ${percentage >= 60 ? "text-green-500" : "text-red-500"}`}>
          {percentage}%
        </div>
        <p className="text-gray-600 mt-2">正确率</p>
        <p className="text-gray-400">{correctCount}/{questions.length} 题</p>
      </div>

      <div className="space-y-3 mb-6">
        {questions.map((q) => (
          <div key={q.id} className={`p-3 rounded-lg ${answers[q.id] === q.answer ? "bg-green-50" : "bg-red-50"}`}>
            <div className="flex items-center gap-2">
              <span className={answers[q.id] === q.answer ? "text-green-500" : "text-red-500"}>
                {answers[q.id] === q.answer ? "✓ 正确" : "✗ 错误"}
              </span>
              <span className="text-gray-600 text-sm">{q.question}</span>
            </div>
            {answers[q.id] !== q.answer && (
              <p className="text-sm text-gray-500 mt-1 ml-6">
                正确答案：{["A", "B", "C", "D"][q.answer]}
              </p>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={onBack}
        className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200 transition"
      >
        返回继续学习
      </button>
    </div>
  );
}