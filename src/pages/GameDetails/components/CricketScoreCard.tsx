import { useGetRawScorecardQuery } from '@/store/api/eventsApi';
import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';

const getBallStyle = (ball: string): string => {
  const base = 'w-6 h-6 md:w-7 md:h-7 flex items-center justify-center text-sm font-bold ';

  if (ball === 'W') return `${base} !bg-red-500 !text-white rounded-full`;

  if (ball === 'WD') return `${base} !bg-yellow-500 !text-black rounded-full`;

  if (ball === '4') return `${base} !bg-blue-500 !text-white rounded-full`;

  if (ball === '6') return `${base} !bg-green-500 !text-white rounded-full`;

  return base;
};
const CricketScoreCard = () => {
  const { eventId } = useParams();
  const { data } = useGetRawScorecardQuery(Number(eventId), {
    skip: !eventId,
    pollingInterval: 2000,
  });

  const [liveMessage, setLiveMessage] = useState('Live');
  const scorecardUrl = data?.scorecard;
  const battingTeam = scorecardUrl?.team1.isBatting ? scorecardUrl?.team1 : scorecardUrl?.team2;
  const bowlingTeam = scorecardUrl?.team1.isBatting ? scorecardUrl?.team2 : scorecardUrl?.team1;
  const crr = battingTeam?.runRate ?? scorecardUrl?.team2.runRate;
  const prevBallsRef = useRef<string[]>([]);
  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.cancel(); // stop previous speech
    window.speechSynthesis.speak(utterance);
  };
  const normalizeBall = (ball: string): string => {
    const value = ball?.toLowerCase();

    if (value === 'w') return 'WD'; // wide
    if (value === 'ww') return 'W'; // wicket (fix API issue)

    return ball.toUpperCase(); // 0,1,2,3,4,6 etc.
  };

  useEffect(() => {
    const balls = scorecardUrl?.lastBalls || [];
    const prevBalls = prevBallsRef.current;

    if (balls.length && prevBalls.length) {
      const latestBall = balls[balls.length - 1];
      const prevBall = prevBalls[prevBalls.length - 1];

      if (latestBall !== prevBall) {
        handleBallUpdate(latestBall || '');
      }
    }

    prevBallsRef.current = balls;
  }, [scorecardUrl?.lastBalls]);

  const handleBallUpdate = (ball: string) => {
    const normalized = normalizeBall(ball);
    let message = '';

    switch (normalized) {
      case '4':
        message = 'FOUR';
        speak('Four');
        break;

      case '6':
        message = 'SIX';
        speak('Six');
        break;

      case 'W':
        message = 'WICKET';
        speak('Wicket');
        break;

      case 'WD':
        message = 'WIDE';
        speak('Wide');
        break;

      case '1':
        message = 'SINGLE';
        speak('Single');
        break;

      case '2':
        message = 'TWO RUNS';
        speak('Two Runs');
        break;

      case '3':
        message = 'THREE RUNS';
        speak('Three Runs');
        break;

      case '.':
      case '0':
        message = 'DOT BALL';
        speak('Dot Ball');
        break;

      default:
        message = normalized;
    }

    setLiveMessage(message);
  };
  if (!data?.scorecard) return null;
  return (
    <div className="scorecard  w-full py-0.5 rounded-md">
      <div className="bg-blue-900 rounded-md p-1 mx-2">
        {/* Row 2: Team names + CRR */}
        <div className="flex items-center justify-between gap-5 px-3 py-0.5 rounded-xl text-sm md:text-base font-bold text-white">
          <div className="space-x-4">
            <span className="text-white  leading-none">{battingTeam?.name}</span>
            <span className="font-bol">{battingTeam?.score}</span>
            {crr !== null && <span className="text-zinc-100 font-bold">CRR {crr?.toFixed(2)}</span>}
          </div>

          {/* Dummy Data */}
          {/* <span className="text-white leading-none">Target: {battingTeam?.score}</span> */}
          {/* Dummy Text */}
          <div className="uppercase font-bold text-sm lg:text-xl text-green-400">
            {liveMessage || scorecardUrl?.status?.message || 'Live'}
          </div>
        </div>

        {/* Row 3: Last balls */}
        <div className="flex items-center justify-between text-sm  py-0.5 px-3">
          <div className="flex items-center font-bold gap-0.5">
            <h1 className="mr-2">Last 6 Balls :</h1>
            {scorecardUrl?.lastBalls?.map((ball, i) => {
              const normalizedBall = normalizeBall(ball);

              return (
                <div key={i} className={getBallStyle(normalizedBall)}>
                  {normalizedBall}
                </div>
              );
            })}
          </div>
        </div>

        {/* Row 1: Team scores */}
        <div className="flex items-center text-sm font-bold  justify-between px-3 py-0.5">
          <p>{scorecardUrl?.status?.message}</p>
          {/* <p>RRR: {battingTeam?.runRate}</p> */}
        </div>
      </div>
      {/* CricketScoreCard overlay */}
    </div>
  );
};
export default CricketScoreCard;
