import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiAlertTriangle } from 'react-icons/fi';
import { Icons } from '@/utils/Icons';
import { partA, partB, partCSports, RuleBlock } from './rulesData';
import {
  tabs,
  TabKey,
  TabBlock,
  liveCasinoBlocks,
  cricketBlocks,
  bookmakerFancyBlocks,
} from './tabContent';

const RuleBlocks: React.FC<{ blocks: RuleBlock[] }> = ({ blocks }) => (
  <div className="flex flex-col gap-2">
    {blocks.map((block, i) => {
      if (block.type === 'heading') {
        return (
          <p key={i} className="text-[14px] sm:text-[15px] font-bold !font-[tahomabd] mt-2">
            {block.text}
          </p>
        );
      }
      if (block.type === 'paragraph') {
        return (
          <p key={i} className="text-[13px] sm:text-[14px] leading-5 font-['Tahoma']">
            {block.text}
          </p>
        );
      }
      return (
        <ul key={i} className="list-disc pl-4 sm:pl-6 flex flex-col gap-1">
          {block.items.map((item, j) => (
            <li key={j} className="text-[13px] sm:text-[14px] leading-5 font-['Tahoma']">
              {item}
            </li>
          ))}
        </ul>
      );
    })}
  </div>
);

const SportsBookContent: React.FC = () => (
  <div className="flex flex-col gap-6">
    <div>
      <p className="text-[16px] font-bold mb-2 !font-[tahomabd]">{partA.title}</p>
      <RuleBlocks blocks={partA.blocks} />
    </div>

    <div>
      <p className="text-[16px] font-bold mb-2 !font-[tahomabd]">{partB.title}</p>
      <RuleBlocks blocks={partB.blocks} />
    </div>

    <div>
      <p className="text-[16px] font-bold mb-2 !font-[tahomabd]">PART C - SPECIFIC SPORTS RULES</p>
      <div className="flex flex-col gap-5">
        {partCSports.map((sport) => (
          <div key={sport.name}>
            <p className="text-[15px] font-bold mb-1 !font-[tahomabd] text-secondaryBg">
              {sport.name}
            </p>
            <RuleBlocks blocks={sport.blocks} />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const TabBlocksView: React.FC<{ blocks: TabBlock[] }> = ({ blocks }) => (
  <div className="flex flex-col gap-3">
    {blocks.map((block, i) => {
      if (block.type === 'heading') {
        return (
          <p key={i} className="text-[14px] sm:text-[15px] font-bold !font-[tahomabd] mt-2">
            {block.text}
          </p>
        );
      }
      if (block.type === 'paragraph') {
        return (
          <p key={i} className="text-[13px] sm:text-[14px] leading-6 font-['Tahoma']">
            {block.text}
          </p>
        );
      }
      if (block.type === 'list') {
        return (
          <ul key={i} className="list-disc pl-4 sm:pl-6 flex flex-col gap-1">
            {block.items.map((item, j) => (
              <li key={j} className="text-[13px] sm:text-[14px] leading-6 font-['Tahoma']">
                {item}
              </li>
            ))}
          </ul>
        );
      }
      return (
        <ul key={i} className="list-disc pl-4 sm:pl-6 flex flex-col gap-3">
          {block.items.map((item, j) => (
            <li key={j} className="text-[13px] sm:text-[14px] leading-6 font-['Tahoma']">
              <span className="font-bold !font-[tahomabd] block">{item.term}</span>
              <span>{item.description}</span>
            </li>
          ))}
        </ul>
      );
    })}
  </div>
);

const tabBlocksMap: Record<Exclude<TabKey, 'sportsBook'>, TabBlock[]> = {
  liveCasino: liveCasinoBlocks,
  cricket: cricketBlocks,
  bookmakerFancy: bookmakerFancyBlocks,
};

const Rules: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey | null>(null);
  const activeTabConfig = tabs.find((t) => t.key === activeTab);

  const handleBack = () => {
    if (activeTab) {
      setActiveTab(null);
    } else {
      navigate(-1);
    }
  };

  if (activeTab && activeTabConfig) {
    return (
      <div className="flex flex-col md:mx-2 mb-6 font-sans text-black dark:bg-darkPanelBg dark:text-white lg:h-[calc(100vh-var(--top-offset)-24px)]">
        <div
          style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
          className="flex items-center gap-2 px-2 md:px-3 py-1.5 shrink-0"
        >
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="flex items-center justify-center shrink-0"
          >
            <Icons.angularLeftArrow className="w-3.5 h-3.5 text-black" />
          </button>
          <span className="font-semibold text-[12px] md:text-[14px]">{activeTabConfig.label}</span>
        </div>

        <div className="bg-white dark:bg-darkPanelBg pt-4 pb-6 px-2 sm:px-3 flex-1 min-h-0 overflow-y-auto">
          {activeTab === 'sportsBook' ? (
            <SportsBookContent />
          ) : (
            <TabBlocksView blocks={tabBlocksMap[activeTab]} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:mx-2 mb-6 font-sans text-black dark:bg-darkPanelBg dark:text-white lg:h-[calc(100vh-var(--top-offset)-24px)]">
      <div
        style={{ background: 'linear-gradient(#fec733, #fbac40)' }}
        className="flex items-center gap-2 px-2 md:px-3 py-1.5 shrink-0"
      >
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className="flex items-center justify-center shrink-0"
        >
          <Icons.angularLeftArrow className="w-3.5 h-3.5 text-black" />
        </button>
        <span className="font-semibold text-[12px] md:text-[14px]">RULES AND REGULATIONS</span>
      </div>

      <div className="bg-white dark:bg-darkPanelBg pt-4 px-2 sm:px-3 shrink-0">
        <div className="flex items-start gap-3 bg-red-600 text-white rounded-md px-4 py-3 mb-4">
          <FiAlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="text-[13px] sm:text-[14px] leading-5">
            <p className="font-bold">NOTE:</p>
            <p>Players using VPN and login from different IP frequently may result to void bets.</p>
            <p>And on the basis of different IP from multiple city we can suspend the account and void bets.</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-5">
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className="flex items-center justify-center rounded-full font-bold text-[11px] sm:text-[13px]"
              style={{
                padding: '8px 16px',
                border: '1px solid var(--secondary-bgcolork)',
                filter: 'var(--btn-dropshadow)',
                backgroundColor: '#fec733',
                color: '#111020',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-darkPanelBg pb-6 px-2 sm:px-3 flex-1 min-h-0 overflow-y-auto">
        <SportsBookContent />
      </div>
    </div>
  );
};

export default Rules;
