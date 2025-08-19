import React, { useState, useEffect } from "react";

// スタイルの定義
const styles = {
  // ゲーム画面全体のラッパー
  gameWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100vh",
    background: "linear-gradient(45deg, #fbc2eb 0%, #a6c1ee 100%)",
  },
  // ゲームのコンテナ
  gameContainer: {
    position: "relative",
    width: "800px",
    height: "600px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
    overflow: "hidden",
  },
  // ゲーム開始前の画面
  startScreen: {
    textAlign: "center",
    paddingTop: "25%",
    color: "white",
  },
  title: {
    fontSize: "4rem",
    textShadow: "3px 3px 0px rgba(0,0,0,0.2)",
  },
  // スタートボタン
  startButton: {
    fontSize: "24px",
    padding: "15px 30px",
    borderRadius: "15px",
    cursor: "pointer",
    background: "linear-gradient(45deg, #ff9a9e 0%, #fecfef 100%)",
    border: "none",
    color: "white",
    fontWeight: "bold",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  // スコア表示
  scoreBoard: {
    position: "absolute",
    top: "20px",
    left: "20px",
    color: "white",
    textShadow: "2px 2px 5px rgba(0,0,0,0.4)",
  },
  // ターゲット（うんち）ボタン
  targetButton: (pos) => ({
    position: "absolute",
    top: pos.top,
    left: pos.left,
    transform: "translate(-50%, -50%)",
    fontSize: "40px",
    padding: "10px",
    borderRadius: "50%",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    // ★ 変更：クリック反応を良くするため、transitionを削除
    filter: "drop-shadow(3px 3px 5px rgba(0,0,0,0.4))"
  }),
  finalScore: {
    marginTop: "30px",
    fontSize: "1.5rem",
    color: "#fff",
    textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
  }
};

const PoopCatcherGame = () => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [pos, setPos] = useState({ top: "50%", left: "50%" });
  const [speed, setSpeed] = useState(1200); // ★ 変更：初速を遅く (800 -> 1200)
  const [playing, setPlaying] = useState(false);

  // タイマー管理
  useEffect(() => {
    if (!playing || timeLeft <= 0) {
        if (timeLeft <= 0) setPlaying(false);
        return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, playing]);

  // ボタン移動
  useEffect(() => {
    if (!playing) return;
    const move = setInterval(() => {
      setPos({
        top: `${Math.floor(Math.random() * 85 + 7.5)}%`,
        left: `${Math.floor(Math.random() * 85 + 7.5)}%`,
      });
    }, speed);
    return () => clearInterval(move);
  }, [speed, playing]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setSpeed(1000); // ★ 変更：初速を遅く
    setPlaying(true);
  };

  const handleClick = () => {
    setScore(score + 1);
    // ★ 変更：速度の上がり方を緩やかに (100 -> 70)
    setSpeed(Math.max(100, speed - 30)); 
  };

  return (
    <div style={styles.gameWrapper}>
      <div style={styles.gameContainer}>
        {!playing ? (
          <div style={styles.startScreen}>
            <h1 style={styles.title}>💩 Poop Catcher 💩</h1>
            <button
              onClick={startGame}
              style={styles.startButton}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0px)";
                e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
              }}
            >
              スタート！
            </button>
            {timeLeft === 0 && (
              <h2 style={styles.finalScore}>最終スコア: {score}</h2>
            )}
          </div>
        ) : (
          <>
            <div style={styles.scoreBoard}>
              <h2>スコア: {score}</h2>
              <h3>残り時間: {timeLeft}秒</h3>
            </div>
            <button onClick={handleClick} style={styles.targetButton(pos)}>
              💩
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PoopCatcherGame;