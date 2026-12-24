// Auto-generated from rules.txt — structured content for the Rules & Regulations page.
export type RuleBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] };

export interface RuleSection {
  title: string;
  blocks: RuleBlock[];
}

export interface RuleSportSection {
  name: string;
  blocks: RuleBlock[];
}

export const partA: RuleSection = {
  title: 'PART A - INTRODUCTION',
  blocks: [
    {
      type: 'heading',
      text: 'Use and interpretation',
    },
    {
      type: 'paragraph',
      text: "These Rules and Regulations ( Rules ) are part of the Site's terms and conditions.",
    },
    {
      type: 'paragraph',
      text: 'The Rules apply to all bets placed on this online betting platform ( Site ). The Rules consist of the following:',
    },
    {
      type: 'list',
      items: [
        'This INTRODUCTION section (Part A);',
        'The GENERAL RULES (set out in Part B below); and',
        'The SPECIFIC SPORTS RULES (set out in Part C below - these apply to certain sports).',
        'The General Rules apply to all bets unless stated otherwise in the Specific Sports Rules. If there is any inconsistency between the Specific Sports Rules and the General Rules, the Specific Sports Rules shall prevail.',
      ],
    },
    {
      type: 'paragraph',
      text: 'The rules governing how markets are offered, managed and/or settled are not the same for every market on each product. In certain circumstances, a bet that is settled as a winner on one product may be settled as a loser on the other product (and vice versa). Additionally, different settlement rules may apply so that, for example, bets that are a winner on one product may be settled as a dead heat or be voided on the other product. Customers must ensure that they familiarise themselves with the relevant rules that apply to the bets that they place on the Site.',
    },
    {
      type: 'heading',
      text: 'Customer responsibility',
    },
    {
      type: 'list',
      items: [
        'Customers should make themselves aware of all of the Rules affecting any market on which they wish to place a bet.',
        'In particular, customers who use the one-click option to place bets are solely responsible for their actions and the Site shall have no liability to such customers for any errors made by customers when using this option.',
      ],
    },
  ],
};

export const partB: RuleSection = {
  title: 'PART B - GENERAL RULES',
  blocks: [
    {
      type: 'heading',
      text: "Matters beyond the Site's reasonable control and malfunctions",
    },
    {
      type: 'paragraph',
      text: 'The Site is not liable for any loss or damage you may suffer because of any: act of God; power cut; trade or labour dispute; act, failure or omission of any government or authority; obstruction or failure of telecommunication services; or any other delay or failure caused by a third party or otherwise outside of our control. In such an event, the Site reserves the right to cancel or suspend access to the Site without incurring any liability.',
    },
    {
      type: 'paragraph',
      text: 'The Site is not liable for the failure of any equipment or software howsoever caused, wherever located or administered, or whether under its direct control or not, that may prevent the operation of the Site.',
    },
    {
      type: 'paragraph',
      text: 'In the event of a technological failure or error which is apparent to the customer, the customer is obliged to notify the Site of such failure/error immediately. If the customer continues to place a bet in these circumstances, they shall take reasonable action to minimise any potential loss. In the absence of such action, the Site reserves the right to void a bet.',
    },
    {
      type: 'paragraph',
      text: 'The Site reserves the right in its absolute discretion to restrict access to the Site, or withhold funds or void any bets outstanding to a customer’s account in its absolute discretion in the event of a technological failure or other malfunction which affects the integrity of the Site whether this is under its direct control or otherwise. Customers will be notified on the Site of any such malfunction which may operate to prevent the placing of further bets or which may result in outstanding bets being voided.',
    },
    {
      type: 'paragraph',
      text: 'In case of suspicion of match fixing and corruption practices in a match the website holds the power to decide to give or to not give payout at all times. There will be no discussion with anyone on the same. Please use our website keeping this in mind at all times.',
    },
    {
      type: 'heading',
      text: 'Managing markets In-Play',
    },
    {
      type: 'heading',
      text: 'General',
    },
    {
      type: 'list',
      items: [
        'For everything other than horseracing and greyhound racing, if a market is not scheduled to be turned in-play but the Site fails to suspend the market at the relevant time, then:',
        "if the event has a scheduled 'off' time, all bets matched after that scheduled off time will be void; and",
        "if the event does not have a scheduled 'off' time, the Site will use its reasonable endeavours to ascertain the time of the actual 'off' and all bets after the time of the 'off' determined by the Site will be void.",
        'The Site aims to use its reasonable endeavours to suspend in-play markets at the start of and at the end of the event. However, the Site does not guarantee that such markets will be suspended at the relevant time.',
        'Customers are responsible for managing their in-play bets at all times.',
        'For the purposes of in-play betting, customers should be aware that transmissions described as live by some broadcasters may actually be delayed or pre-recorded. The extent of any delay may vary depending on the set-up through which they are receiving pictures or data.',
        "All markets other than soccer markets - not suspending at the time of the 'off'",
        "In relation to markets which are scheduled to be turned in-play, the Site aims to use its reasonable endeavours to turn such markets in-play at the time of the 'off'. However, the Site does not guarantee that such markets will be suspended and turned in-play at the time of the 'off'.",
        "If a market is scheduled to be turned in-play but the Site does not suspend the market and cancel unmatched bets at the time of the 'off' and the market is not turned in-play with unmatched bets cancelled at any time during the event, all bets matched after the scheduled time of the 'off' will be void (in the case of horseracing and greyhound racing, bets will be void from the official rather than the scheduled 'off' time). If the event does not have a scheduled 'off' time, the Site will use its reasonable endeavours to ascertain the time of the actual 'off' and all bets after the time of the 'off' determined by the Site will be void.",
        "If a market is scheduled to be turned in-play but the Site does not suspend the market at the time of the 'off' (so unmatched bets are not cancelled at that time), but the market is intentionally turned in-play at a later time during the event, all bets matched after the time of the 'off' will stand.",
        'Soccer markets - not suspending at kick-off or on the occurrence of a Material Event and rules relating to VAR',
      ],
    },
    {
      type: 'heading',
      text: 'Not suspending at kick-off',
    },
    {
      type: 'list',
      items: [
        'In relation to soccer markets that are scheduled to be turned in-play, the Site aims to use its reasonable endeavours to turn such markets in-play at kick-off and to suspend such markets on the occurrence of a Material Event (see definition of Material Event below).',
        'The Site does not guarantee that such markets will be suspended and turned in-play at kick-off.',
        'If a market is scheduled to be turned in-play but the Site does not suspend the market at kick-off and the market is not turned in-play at any time during the match, all bets matched after the scheduled time of the kick-off will be void.',
        'If a market is scheduled to be turned in-play but the Site does not suspend the market at kick-off (so unmatched bets are not cancelled at that time), but the market is turned in-play at a later time during the match, all bets matched after the scheduled time of the kick-off and before the first Material Event will stand. However, if there has been one or more Material Events , any bets matched between the first Material Event and the market being turned in-play will be void.',
        'Not suspending on the occurrence of a Material Event and cancellations of Material Events due to VAR',
        'If the Site does not suspend a market on time for the occurrence of a Material Event, the Site reserves the right to void bets unfairly matched after the Material Event has occurred. Voiding of these bets may take place during the event or retrospectively once a game is completed.',
        'Where a Material Event is cancelled due to a determination made via a video assistant referee, the Site will void all bets which are matched between the occurrence of the Material Event and the cancellation of it. The voiding of any such bets may take place during the event or retrospectively once a game is completed.',
      ],
    },
    {
      type: 'heading',
      text: 'Definition of Material Event',
    },
    {
      type: 'paragraph',
      text: 'For the purpose of these Rules, a Material Event shall mean a goal being scored, a penalty being awarded or a player being sent off.',
    },
    {
      type: 'heading',
      text: 'Results and market settlement',
    },
    {
      type: 'heading',
      text: 'General',
    },
    {
      type: 'list',
      items: [
        'Markets will be settled in accordance as set out in the Specific Sports Rules.',
        'Where the Specific Sports Rules do not specify how and on what basis a market will be settled, markets will be settled on the official result of the relevant governing body regardless of any subsequent disqualification or amendment to the result (except if an amendment is announced within 24 hours of the initial settlement of the relevant market in order to correct an error in reporting the result).',
        'If no official result of a relevant governing body is available, the result will be determined by the Site (acting reasonably) using information from independent sources. In such cases, if any new information comes into the public domain within 48 hours of settlement, then the Site shall (acting reasonably) determine either: (i) whether the market should be reinstated or resettled in light of this new information; or (ii) whether or not to wait for further information before deciding whether to reinstate or resettle the market. Except where the Site has announced that it is waiting for further information, any information that comes into the public domain more than 48 hours after a market has been settled shall not be considered by the Site (regardless of whether or not such information may have led to a different result).',
        "In the event of any uncertainty about any result or potential result, the Site reserves the right to suspend settlement of any market for an unlimited period until the uncertainty can be resolved to the reasonable satisfaction of the Site. The Site reserves the right to void any market if the uncertainty regarding settlement cannot be resolved to the Site's reasonable satisfaction.",
      ],
    },
    {
      type: 'heading',
      text: 'Resettlements',
    },
    {
      type: 'list',
      items: [
        "Markets are generally settled shortly after the end of the event in question. the Site may settle (or part-settle) some markets before the official result is declared (or may increase a customer's 'available to bet' balance by the minimum potential winnings of that customer on a given market) purely as a customer service benefit. However, the Site reserves the right to amend the settlement of the market if: (i) the official result is different to the result on which the Site initially settled the market; or (ii) if the whole market is eventually voided (e.g. for an abandoned event).",
        'The Site reserves the right to reverse the settlement of a market if a market is settled in error (for example, a human or technical error).',
        "If The Site resettles a market, this may lead to amendments being made to a customer's balance to reflect changes in market settlement.",
      ],
    },
    {
      type: 'heading',
      text: 'Non-runners, withdrawals and disqualifications',
    },
    {
      type: 'list',
      items: [
        "Subject always to the Site's right to void bets under its terms and conditions or for any exception under the Rules, if a market contains a statement that says All bets stand, run or not (or something similar), then all bets on a team or competitor will stand regardless of whether or not the team or competitor starts the event or takes any part in the event.",
        'If a team or competitor is disqualified, withdraws or forfeits after starting an event they will be deemed a loser providing at least one other team or competitor completes the event. If no team or competitor completes an event (having started) then all bets will be void except for bets on any markets which have been unconditionally determined.',
      ],
    },
    {
      type: 'heading',
      text: "Winner with [named selection]' markets",
    },
    {
      type: 'list',
      items: [
        "The Site may from time to time offer markets that are dependent on the participation of a particular competitor. If the competitor named in a 'Winner with …' market title does not participate in the tournament or event then all bets on the market will be void.",
        'A team or competitor will be deemed to have participated if they have taken part to the extent necessary to record an official result or classification (including any disqualification but excluding any did not start or equivalent classification).',
      ],
    },
    {
      type: 'heading',
      text: 'Abandonments, Cancellations, Postponements',
    },
    {
      type: 'paragraph',
      text: 'Some markets have different rules and these are listed in the Specific Sports Rules. However, where a market has no rules in the Specific Sports Rules in relation to an abandonment, cancellation and/or postponement the following shall apply.',
    },
    {
      type: 'paragraph',
      text: 'In relation to any match, fixture, game, individual event, or similar: If the event is not completed within three days after the scheduled completion date, then all bets on markets for this event will be void, except for bets on any markets that have been unconditionally determined.',
    },
    {
      type: 'heading',
      text: 'Change of venue',
    },
    {
      type: 'paragraph',
      text: 'Some markets have different rules and these are listed in the Specific Sports Rules.',
    },
    {
      type: 'paragraph',
      text: 'However, if change of venue is not dealt with in the Specific Sports Rules then the following shall apply:',
    },
    {
      type: 'list',
      items: [
        'For any team sport: if the scheduled venue is changed after the market is loaded by the Site, all bets will be void only if the new venue is a home ground of the original away team',
        'For all categories or markets other than team sports: if the scheduled venue is changed after the market is loaded by the Site, all bets will stand.',
        'If there is a change in the type of scheduled surface after the market has been loaded, all bets will stand.',
      ],
    },
    {
      type: 'heading',
      text: 'Periods of time',
    },
    {
      type: 'paragraph',
      text: 'Some markets have different rules and these are listed in the Specific Sports Rules. However, if not dealt with in the Specific Sports Rules then the following shall apply.',
    },
    {
      type: 'paragraph',
      text: 'If the scheduled duration of an event is changed after the market has been loaded but before the start of the event, then all bets will be void.',
    },
    {
      type: 'paragraph',
      text: 'Some markets refer to the length of time until an occurrence in the event (e.g. time of first goal). If an event happens in stoppage or injury time after any regular time period then it will be deemed to have occurred at the end of the regular time period. For example, if a goal is scored in first half stoppage-time in a soccer match it will be deemed to have occurred on 45 minutes.',
    },
    {
      type: 'paragraph',
      text: "All bets apply to the relevant full 'regular time' period including stoppage time. Any extra-time and/or penalty shoot-out is not included.",
    },
    {
      type: 'paragraph',
      text: "References within these Rules to a particular number of 'days' shall mean the end of the day local time after the expiry of the specified number of days.",
    },
    {
      type: 'heading',
      text: 'To qualify markets',
    },
    {
      type: 'paragraph',
      text: 'Some markets have different rules and these are listed in the Specific Sports Rules. However, if not dealt with in the Specific Sports Rules then the following shall apply.',
    },
    {
      type: 'paragraph',
      text: "Any 'to qualify' market (e.g. to reach the final markets) will be determined by the competitor or team that qualifies, whether or not they take part in the next round or event for which they have qualified. Markets will be settled after the qualifying stage and any subsequent disqualification or amendment to the result will not count.",
    },
    {
      type: 'heading',
      text: 'Dead heats',
    },
    {
      type: 'paragraph',
      text: 'Unless stated otherwise in the Specific Sports Rules the Dead Heat Rule applies to bets on a market where there are more winners than expected.',
    },
    {
      type: 'paragraph',
      text: "For each bet matched on a relevant winning selection, the stake money is first reduced in proportion by multiplying it by the sum of the number of winners expected, divided by the number of actual winners (i.e. stake multiplied by (number of winners expected/number of actual winners)). The winnings are then paid to the successful backers on this 'reduced stake' (reduced stake multiplied by traded price) and the remaining stake money is paid to the appropriate layers.",
    },
    {
      type: 'heading',
      text: 'Miscellaneous',
    },
    {
      type: 'list',
      items: [
        'All references to time periods in the Rules relate to the time zone in which the event takes place. For example, a reference to the start time of a football match, relates to the local kick-off time.',
        'All information supplied by the Site is done so in good faith. However, the Site cannot accept liability for any errors or omissions in respect of any information, such as the posting of prices, runners, times, scores, results or general statistics.',
        'The Site reserves the right to correct any obvious errors and shall take all reasonable steps to ensure markets are administered with integrity and transparency.',
        'If an incorrect team or competitor name is displayed (excluding minor spelling mistakes) or the incorrect number of teams, competitors or outcomes is displayed in any complete market or a market is otherwise loaded using incorrect information or includes any obvious error, then the Site reserves the right to suspend the market and (providing it acts reasonably) to void all bets matched on the market.',
        'Customers are responsible for ensuring that they satisfy themselves that the selection on which they place a bet is their intended selection. For example, in the case of a competitor bearing the same name as another individual not competing in the relevant event, the onus is on the customer to ensure that they know which competitor the Site has loaded into the relevant market and to ensure that they are placing their bet on their chosen competitor.',
        'The Site may, in its sole and absolute discretion, decide to suspend betting on a market at any time (even if such suspension is earlier than anticipated by the Rules). In the interests of maintaining integrity and fairness in the markets, the Site may also void certain bets in a market or void a whole market in its entirety.',
        'The Site reserves the right to close or suspend a customer’s account if it considers that that customer has used the Site in an unfair manner, has deliberately cheated or taken unfair advantage or if the customer’s account is being used for the benefit of a third party. The Site also reserves the right to close or suspend a customer’s account if it considers that it has been used in a fraudulent manner or for illegal and/or unlawful or improper purposes.',
        'The Site reserves the right to amend the Rules at any time. Any such revision will be binding and effective immediately on the posting of such rule changes on the Site and any markets loaded after the new Rules have been posted shall be governed by the new Rules.',
        'The Site reserves the right to cancel unmatched bets to protect customers at any time.',
      ],
    },
    {
      type: 'heading',
      text: 'On the settlement of any market, amounts relating to:',
    },
    {
      type: 'paragraph',
      text: 'winnings/losses on bets; and',
    },
    {
      type: 'heading',
      text: 'any charges',
    },
    {
      type: 'paragraph',
      text: 'will be rounded up or down to the nearest two decimal places',
    },
    {
      type: 'heading',
      text: 'Multiple accounts',
    },
    {
      type: 'paragraph',
      text: 'Customers are not permitted to hold multiple accounts. This includes holding an account with any other site operating on the same platform as this Site.',
    },
    {
      type: 'paragraph',
      text: 'Customers who continue to operate multiple accounts will have their accounts linked and managed accordingly which may affect the extent to which bets can be placed on the Site.',
    },
    {
      type: 'paragraph',
      text: 'If the Site believes, in its absolute discretion, that customers have registered and/or used more than one account, and/or acted in collusion with one or more other individuals through a number of different accounts, the Site reserves the right to void bets and/or withhold any winnings arising from such a behaviour.',
    },
    {
      type: 'heading',
      text: 'Use of Virtual Private Network (VPN) and Proxy Servers',
    },
    {
      type: 'paragraph',
      text: 'Customers using VPN applications to mask location or proxy servers to mask device are liable to having bets invalidated.',
    },
    {
      type: 'paragraph',
      text: 'Customers appearing from multiple IP locations are also liable to having bets invalidated.',
    },
    {
      type: 'heading',
      text: 'Cheating/Sniping',
    },
    {
      type: 'paragraph',
      text: 'The Site holds the full rights of invalidating the bets which are caught in cheating of any case, Settling of the accounts can be hold till 14 days from the date of cheating.',
    },
    {
      type: 'paragraph',
      text: 'Cheating of any kind is not allowed and customers bets who are deemed to be cheating are liable to have bets made void.',
    },
    {
      type: 'paragraph',
      text: 'Cheating includes but is not limited to; market price manipulation, court siding, sniping and commission abuse.',
    },
    {
      type: 'paragraph',
      text: 'The use of algorithmic or robotic trading systems is strictly prohibited on this website. Any trades executed using automated bots or algorithms will be subject to invalidation, and accounts may be suspended or terminated without notice. Users are expected to comply with all applicable regulations to ensure fair trading practices.',
    },
    {
      type: 'heading',
      text: 'Anti-Cheating & Blacklist Policy*',
    },
    {
      type: 'paragraph',
      text: 'The website reserves the full right to invalidate any and all bets placed by users identified as cheaters — at any time and without prior notice. This condition is explicitly stated in our Rules section, and every proof or confirmation issued by us carries a clear warning against fraudulent activity.',
    },
    {
      type: 'paragraph',
      text: 'We strictly prohibit group betting, collusion, or any form of unfair advantage. Individuals or groups found engaging in such behavior will be permanently blacklisted and barred from accessing our website or any of our associated white-label platforms.',
    },
    {
      type: 'paragraph',
      text: 'If any connection to such users or groups is detected, all related bets and accounts will be immediately voided. Therefore, we strongly advise blacklisted individuals or associated parties not to access or log in to our platform.',
    },
    {
      type: 'paragraph',
      text: 'Our objective is to maintain a transparent and fair environment for genuine users. If you fall under the categories mentioned above, please refrain from using our platform to avoid any disputes — we are not interested in conducting business with you.',
    },
    {
      type: 'heading',
      text: 'Line Session',
    },
    {
      type: 'paragraph',
      text: 'How many runs would be scored in mentioned overs, If ‘Back’ bet is made then it will be win bet if the runs scored in the mentioned overs are equal or more then the Backed Runs otherwise it will be a Lost bets.If ‘Lay’ bet is made then it will be a win bet if Runs scored in the mentioned overs are less than the lay runs otherwise it will be lost bet.',
    },
    {
      type: 'paragraph',
      text: 'All the line markets will be settled only if the mentioned stipulated overs are completed or if the Batting team is bowled out (All out) or the runs are chased, given the inning’s stipulated(or reduced) overs are more than or equal to the stipulated over of that particular line Market.',
    },
    {
      type: 'paragraph',
      text: 'Matched Tied and Completed Match doesn’t affect the settling of Line markets.',
    },
  ],
};

export const partCSports: RuleSportSection[] = [
  {
    name: 'Cricket',
    blocks: [
      {
        type: 'heading',
        text: 'General',
      },
      {
        type: 'list',
        items: [
          "If a ball is not bowled during a competition, series or match then all bets will be void except for those on any market that has been unconditionally determined (e.g. in the 'Completed Match' market).",
          'If a match is shortened by weather, all bets will be settled according to the official result (including for limited overs matches, the result determined by the Duckworth Lewis method).',
          'In the event of a match being decided by a bowl-off or toss of the coin, all bets will be void except for those on markets that have been unconditionally determined.',
        ],
      },
      {
        type: 'heading',
        text: 'Test matches',
      },
      {
        type: 'list',
        items: [
          'If a match starts but is later abandoned for any reason other than weather (which may include but is not limited to: dangerous or unplayable wicket or outfield; pitch vandalism; strike or boycott; crowd protests/violence; stadium damage; acts of terrorism; and acts of God), the Site reserves the right to void all bets, except for those on markets that have been unconditionally determined.',
          'If the match is not scheduled to be completed within five days after the original scheduled completion date, then all bets on markets for this event will be void, except for bets on any markets that have been unconditionally determined.',
        ],
      },
      {
        type: 'heading',
        text: 'Limited Over matches',
      },
      {
        type: 'list',
        items: [
          "If a match is declared No Result'', bets will be void on all markets for the event except for those markets which have been unconditionally determined or where the minimum number of overs have been bowled as laid out in the market specific information.",
          'In the event of a new toss taking place on a scheduled reserve day for a limited overs match all bets that were placed after 30 minutes before the original scheduled start of play on the first day will be made void. This rule relates to all markets except those that have been unconditionally determined (e.g. in the win the toss and toss combination markets).',
        ],
      },
      {
        type: 'heading',
        text: 'Super Over - Rules',
      },
      {
        type: 'paragraph',
        text: 'MARKET INFORMATION',
      },
      {
        type: 'paragraph',
        text: 'Which team will win this Super Over? This market will be activated once Betfair are aware a Super Over is to be played The market will be turned IN PLAY at the start of the Super Over. This market will not be actively managed therefore it is the responsibility of all customers to manage their positions. This market will be settled based on the number of runs scored by each team in the Super Over. For the avoidance of doubt, if scores are tied at the completion of both innings in the Super Over then the market will be settled as a Dead Heat except in cases where more than one Super Over is played, where it will be settled on the winner of the final over.',
      },
      {
        type: 'heading',
        text: 'This is a cross-matching market',
      },
      {
        type: 'heading',
        text: 'Customers should be aware that',
      },
      {
        type: 'list',
        items: [
          'Transmissions described as live by some broadcasters may actually be delayed and that all in-play matches are not necessarily televised.',
          'The extent of any such delay may vary between customers, depending on the set-up through which they are receiving pictures or data.',
        ],
      },
      {
        type: 'heading',
        text: 'Lunch Favourite',
      },
      {
        type: 'list',
        items: [
          'The team which is favourite at lunch will be considered as lunch favourite or the team which is favourite after first inning last ball will be considered as lunch favourite in our exchange.',
          'In any circumstances management decision will be final.',
          'In case of tie in T20 or one day in lunch favourite game, all bets will be deleted in our exchange.',
          'In case overs are reduced in a match, the team which favourite at lunch will be considered as lunch favourite.',
          'For example :- if match is reduced to 18 over per side in t20 or Oneday then after 18 over the team which is favourite at lunch will be considered as lunch favourite.',
          'In case of weather, 1st innings match overs are reduced and direct target is given to team which will bat in 2nd inning then lunch favourite will be considered after target is given at lunch.',
          'For example :- in T20 match rain comes at 14 over and match is interrupted due to rain and direct target is given to 2nd batting team, then team which is favourite in match odds after target is given in match, will be considered as lunch favourite.',
        ],
      },
      {
        type: 'heading',
        text: 'Completed Match',
      },
      {
        type: 'list',
        items: [
          'A match will be treated as Completed when the required number of overs for that game have been completed as determined by the match officials. If the required number of overs for that match has not been completed, the match will be treated as Match Abandoned or No Result and bets will be settled accordingly.',
          'Please be aware that bets will carry over onto any reserve day and will be settled on the official result of the match. If a match is postponed or abandoned for any reason other than weather (which may include but is not limited to: dangerous or unplayable wicket or outfield; pitch vandalism; strike or boycott; crowd protests/violence; stadium damage; acts of terrorism; and acts of God), The Site reserves the right to void all bets on this market.',
        ],
      },
      {
        type: 'heading',
        text: 'Sessions/Innings/Player Runs',
      },
      {
        type: 'paragraph',
        text: 'All session/innings/player runs are based on Haar-Jeet odds format.',
      },
      {
        type: 'heading',
        text: 'In the event of rain reduced innings:',
      },
      {
        type: 'list',
        items: [
          'If an innings is curtailed before the original scheduled start of play, all bets will be settled.',
          'If an innings is curtailed after start of play, then all bets on markets for this event will be settled up to the stipulated new innings length.',
          'In any session market, in the event a session is not completed in full because a team is all out or declared, all bets will remain valid and the market will be settled at the innings score.',
          "For Advance Session markets denoted by 'ADV' in market name only the 1st team to bat Innings markets are valid. For Test Matches the 1st innings for each team is valid.",
          'We endeavour to suspended all ADV markets during the toss but this is not guaranteed for all events and dependent on media coverage. The site reserves the right to void bets deemed to take advantage of information not generally available.',
          'If any fixture is subject to conditions that may alter the length, structure or format of the fixture in any manner (e.g. rain), ADV markets may be suspended.',
          'Batsman Runs - bets will stand if the batsman has faced one ball or is given out before first ball is faced. Score counts if batsman is Not-Out including if innings is declared. In case of rain, match abandoned etc. settled bets will be valid.',
          'This market will be settled based on the total number of runs scored at the fall of the first wicket. If there are no wickets than the total runs scored in the innings end will be settled.',
          'Runs at Fall of Next Wicket - The score before the fall of the specified wicket determines the result of the market. If a team declares or reaches their target then the score at the conclusion of the innings will determine the settlement of the bets. Bets will be void should no more play take place following the intervention of rain, or any other delay, as the ability to reach previous quotes offered will have been removed. In case of rain, match abandoned etc. settled bets will be valid.',
          'Over Total Runs – Bets will be settled on the total number of runs scored during the 1st over of the match. The over must be completed for bets to stand unless settlement is already determined.',
          'If a batsman hits more that 49runs it will not count within the 30-run session market.',
          "A batsman's century will not count within the 50-run session market.",
          'In the instance that a market is not suspended upon the completion of the market, all bets placed after the time of completion may be made void.',
          'ADV Opening Batsmen markets are only valid if the batsmen selected in the market opens the batting. If the opening batsmen change, then the opening batsmen market in relation to the particular player who was changed will be made void.',
          'Extras and penalty runs will be included for settlement purposes with the exception of penalty runs awarded due to a slow over rate which will be excluded',
        ],
      },
      {
        type: 'heading',
        text: 'Format Specific Session Runs Rules',
      },
      {
        type: 'heading',
        text: 'Test Matches',
      },
      {
        type: 'list',
        items: [
          'Test Matches (Meter Paari) - All bets, open or closed, on a team’s innings runs shall be void if 70 full overs are not bowled unless one team has won, is dismissed or declares prior to that point.',
          'ADV markets for both teams will be valid in test matches, regardless of which team bats first.',
          'Where a session is open for a nominated number of overs but the team declare before the end of that session, the session is made complete by the remaining number of balls from the opposing team’s innings that follows the declaration.',
          'Day 1, session 1, a minimum of 25 overs must be bowled, otherwise all bets in this session market will be void.',
          'Day 1, session 2, a minimum of 25 overs must be bowled, otherwise all bets in this session market will be void.',
          '1st Day Total Run markets will only be valid if a minimum of 80 overs are bowled on this day. Otherwise all bets in this market will be void.',
          'Test Matches - (PLAYERS METER) Individual Batsmen Runs / Partnerships - All bets, open or closed, on an individual batsman or partnership runs shall be void if 50 full overs are not bowled unless one team has won, is dismissed or declares prior to that point. Bets on partnership totals make up when the next wicket falls. If a batsman in the relevant partnership retires hurt, the partnership is treated as continuing between the remaining batsman and the batsman who comes to the wicket. A partnership is also treated as being ended by the end of an innings.',
          'Total Match Four, Total Match Sixes, Total Match Runs, Total Match Wides, Total Match Extras, Total Match Wicket, Top Batsmen, Highest Over, Innings Designated Line Markets will only be valid if the third innings is played. Otherwise, all bets will be void.',
          'Next Batsman Out markets - if a player retires injured, bets will be void in this market.',
        ],
      },
      {
        type: 'heading',
        text: 'Limited Overs Matches',
      },
      {
        type: 'list',
        items: [
          'Limited Overs Matches - (Player Meter), Individual Batsmen Runs or Partnerships - In a limited overs match where bets may be made on an individual batsman or partnership runs in-play and the innings is curtailed or subject to any reduction in overs, then these markets will be settled at the midpoint of the last available quote before the overs were reduced. If the innings resumes at a later time, a new market may be formed. If a customer wants a position in the new market they are required to place a new bet. If there are any subsequent reductions in overs, exactly the same rules will continue to apply i.e. the market is settled at the midpoint of the last available quote before the overs were reduced and a new market may be formed.',
          'Total Match Four,Total Match Sixes, Total Match Runs, Total Match Wides, Total Match Extras, Total Match Wicket, Top Batsmen, Highest Over, Innings Designated Line Markets will only be valid if the second innings is played. Otherwise, all bets will be void.',
          'In the event of an inning length being altered due to rain, match abandonment or any other condition, markets already settled will remain settled and all bets will remain valid. Bets in markets that are yet to be determined will be void.',
        ],
      },
      {
        type: 'heading',
        text: 'Exchange Runs',
      },
      {
        type: 'list',
        items: [
          'Bets are placed in an exchange and matched with corresponding bets.',
          'Bets will be matched at the requested run line or better.',
          'All exchange runs are based on decimal odds format.',
          'All bets are placed at 2.00 odds.',
          'Bets will be void in the following cases, regardless of whether the outcome of the bet is already unconditionally determined:',
          'if the scheduled number of overs for the innings is reduced by rain interruption and at settlement time, the actual number of overs bowled is less than the number of overs stipulated for the market; or',
          'if the scheduled number of overs for the innings is reduced for any other reason after the innings has begun, and at settlement time, the reduced number of scheduled overs is less than the number of overs stipulated for the market.',
          'Please note that if the batting side reach their target within the total amount of stipulated overs or have been bowled out and the innings hasn’t been reduced in overs to less than the stipulated number of overs for the market, the market will be settled as complete.',
        ],
      },
      {
        type: 'heading',
        text: 'GENERAL RULES:',
      },
      {
        type: 'paragraph',
        text: '1.Incomplete session will be cancelled but completed session will be settled.',
      },
      {
        type: 'paragraph',
        text: '2.In case of match abandoned, cancelled, no result etc. completed sessions will be settled.',
      },
      {
        type: 'paragraph',
        text: '3.In case of a Tie match, only match odds will be cancelled , completed sessions will be continue.',
      },
      {
        type: 'paragraph',
        text: '4.In Advance market only 1st inning valid.',
      },
      {
        type: 'paragraph',
        text: '5.Total Match Four ,Total Match Sixes,Total Match Runs,Total Match Wides,Total Match Wicket. If Over Gets Less Then All BET Will Cancel This Rule For Limited Over Matches Like 20 Overs And 50 Overs Game.',
      },
      {
        type: 'paragraph',
        text: '6.Batsman Runs (In-Play)(back/lay) runs bets will stand after batsman has faced one ball or is given out before first ball is faced. Score counts if batsman is Not-Out including if innings is declared. In case of rain, match abandoned etc. settled b ets will be valid.',
      },
      {
        type: 'paragraph',
        text: '7.Runs at Fall of 1st Wicket At least one delivery must be bowled, if no wickets fall bets will be void unless settlement is already determined.',
      },
      {
        type: 'paragraph',
        text: '8.Lambi Paari : In 20-20 match entire twenty overs should be bowled, in case of rain or any delay if even one over is deducted the bets will be cancelled. In One Day match entire 50 overs should be bowled, in case of rain or any delay if even one over is deducted the bets will be cancelled.',
      },
      {
        type: 'paragraph',
        text: '9.1st Over Total Runs Prices will be offered for the total runs scored during the 1st over of the match. Extras and penalty runs will be included. The over must be completed for bets to stand unless settlement is already determined.',
      },
      {
        type: 'paragraph',
        text: '10.Runs at Fall of Next Wicket The total innings runs scored by a team before the fall of the specified wicket determ ines the result of the market. If a team declares or reaches their target then the total amassed will be the result of the market. Bets will be void should no more play take place following the intervention of rain, or any other delay, as the ability to reach previous quotes offered will have been removed . In case of rain, match abandoned etc. settled bets will be valid.',
      },
      {
        type: 'paragraph',
        text: '11.Khadda Fancy is Valid Only for First Innings of the Match In Case of Rain or If Over Gets Reduced then this Ma rket Will get Void.',
      },
      {
        type: 'list',
        items: [
          '12.In next men out fancy if player is injured particular fancy will be deleted.',
          '13.In fall of wicket one batsman is injured partnership is continued in next batsman.',
        ],
      },
      {
        type: 'paragraph',
        text: '14.If batsman faced one ball result will be valid.',
      },
      {
        type: 'heading',
        text: '15.TOTAL MATCH WIDES ADV-',
      },
      {
        type: 'paragraph',
        text: 'This market will consider only the wides thrown by the bowler. It will not consider the extra runs on wide ball.',
      },
      {
        type: 'paragraph',
        text: 'TEST RULES:',
      },
      {
        type: 'paragraph',
        text: '1.In advance market only 1st inning valid.',
      },
      {
        type: 'paragraph',
        text: '2.Completed session will be settled.',
      },
      {
        type: 'paragraph',
        text: '3.If sessions not completed like england (80 over eng)session in case england declares or all out at 75 over session w ill be continue in australia inning.',
      },
      {
        type: 'paragraph',
        text: '4.Due to weather situation match has been stopped all lambi trades will be void.',
      },
      {
        type: 'paragraph',
        text: '5.Mandatory 70 over played in test lambi paari/ Innings run. If any team all-out or declaration lambi paari/ innings run is valid.',
      },
      {
        type: 'paragraph',
        text: '6.Fall of wicket and batsman runs due to weather condition or match abandoned the result will be given as per score.',
      },
      {
        type: 'paragraph',
        text: '7.If batsman faced one ball result will be valid.',
      },
      {
        type: 'paragraph',
        text: '8.All bets of single over session will be deleted in case session is incomplete. For example innings declared or matc h suspended to bad light or any other conditions.',
      },
      {
        type: 'paragraph',
        text: '9.1st Day Total Run markets will only be valid if a minimum of 80 overs are bowled on this day. Otherwise all bets in this market will be void.',
      },
      {
        type: 'paragraph',
        text: '10.1st day 1st session run minimum 25 over must be bowled otherwise 1st day 1st session will be void. 1st day 2nd session run minimum 25 over must be bowled otherwise 1st day 2nd session will be void.',
      },
      {
        type: 'heading',
        text: '11. TOTAL MATCH WIDES ADV-',
      },
      {
        type: 'paragraph',
        text: 'This market will consider only the wides thrown by the bowler. It will not consider the extra runs on wide ball.',
      },
      {
        type: 'paragraph',
        text: 'ODI RULES: SESSION:',
      },
      {
        type: 'paragraph',
        text: '1.In advance market only 1st inning valid.',
      },
      {
        type: 'paragraph',
        text: '2.Match 1st over run valid only in 1st inning.',
      },
      {
        type: 'paragraph',
        text: '3.Completed session is valid in case weather condition or match abandoned runnning session will be deleted.',
      },
      {
        type: 'paragraph',
        text: '4.Incomplete session will be cancelled but completed session will be settled.',
      },
      {
        type: 'paragraph',
        text: '5.In One Day match entire 50 overs should be bowled in case of rain or any delay if even one over is deducted the b ets will be cancelled.',
      },
      {
        type: 'paragraph',
        text: '6.If batsman faced one ball result will be valid.',
      },
      {
        type: 'paragraph',
        text: '7.Fall of wicket and batsman runs due to weather condition or match abandoned the result will be given as per score.',
      },
      {
        type: 'paragraph',
        text: '8.Total match four ,total match sixes,total match runs,total match wides,total match wicket or all other fancy if over get less then all bet will be deleted.',
      },
      {
        type: 'heading',
        text: '9. TOTAL MATCH WIDES ADV-',
      },
      {
        type: 'paragraph',
        text: 'This market will consider only the wides thrown by the bowler. It will not consider the extra runs on wide ball.',
      },
      {
        type: 'heading',
        text: 'T20 RULES:',
      },
      {
        type: 'paragraph',
        text: '1.In advance market only 1st inning valid. 2.Match 1st over run valid only in 1st inning.',
      },
      {
        type: 'paragraph',
        text: '3.Completed session is valid in case weather condition or match abandoned runnning session will be deleted.',
      },
      {
        type: 'paragraph',
        text: '4.Incomplete session will be cancelled but completed session will be settled.',
      },
      {
        type: 'paragraph',
        text: '5.In T20 match entire 20 overs should be bowled in case of rain or any delay if even one over is deducted the bets w ill be cancelled.',
      },
      {
        type: 'paragraph',
        text: 'Genie Bet Markets',
      },
      {
        type: 'heading',
        text: 'General Twenty20 Cricket Betting Rules',
      },
      {
        type: 'list',
        items: [
          'Genie Bets placed on Twenty20 Cricket are not inclusive of any ‘Super Over’. Bets are settled on the maximum allotted overs per team (20).',
          'Any reference to ‘bet’ refers to the entire contents of a Genie Bet betslip. Any reference to a ‘selection’ is in reference to one selection within the related bet. Genie Bet is the aggregate bet compromised of all constituent selections.',
          'If a player in the bet does not take any part in the match, then the whole bet will be made void, regardless of the rest of the selections within the bet. If the player takes to the pitch, then all player related bets will be settled accordingly as win/loss. ‘Player A to get 1+ Six’ would be a losing selection if he participates in fielding but does not bat. ‘Player B to get 1+ Wicket’ would be a losing selection if he takes any part in the match regardless of whether he bowls. This ruling refers to any player related markets. Please refer to section 2 (Bet Type Settlement Rules) for player related market breakdowns and rulings.',
          'Any void selection within your bet, will deem the entire bet void.',
          'If all the selections within the bet are valid (all players involved within the bet take part within the match), any losing selection within the bet will deem the entire bet a losing bet. A winning slip must be comprised of winning selections only.',
          'For any obvious pricing errors, we reserve the right to cancel/void any bets placed at that wrong price. We also reserve the right to cancel/void any bets on events where the venue is changed after the publication of odds.',
          'In the event of a batsman retiring for any reason, all relevant batting markets for this batsman will be settled on the runs at the time of their retirement.',
          'Any markets ending in ‘dead heats’ will be deemed as losers. For example, if you are to bet Player A ‘Top bat for his team’ and both him and Player B are top run scorers on the joint number of runs for their team- this would constitute a loser.',
          'All ‘Team Runs’ markets will stand independent of the toss result. For example, ‘Over 150 Team A Runs’ is resulted even when Team B bat first and achieve 140 runs.',
          'All markets will be settled on the result of the match on the day that it is played and completed. Any results that are changed retrospectively will not alter the settlement of the market.',
          'If a match is postponed before the scheduled start and is subsequently rescheduled to be played less than 24 hours (inclusive) from the originally allotted start time, all bets will stay active and will be settled upon the result of the rescheduled match. If a match is postponed before the original start date/time and is subsequently rescheduled to be played more than 24 hours from the original start time, all bets will be voided.',
          'Any match where the start date/time has been altered well in advance (e.g. to ease fixture congestion) will not be classed as postponed.',
          'For matches played at a neutral venue, all bets will still count regardless of the order the teams are listed and whether we have indicated it is as being played at a neutral venue (except in the situation of an obvious pricing error, please refer to 1.5).',
          'In the event of a batsman retiring for any reason, all relevant batting markets for this batsman will be settled on the runs at the time of their retirement.',
        ],
      },
      {
        type: 'heading',
        text: 'Bet Type Rules',
      },
      {
        type: 'list',
        items: [
          'Who will win? - You are betting on the result, e.g. Team A, Draw or Team B…',
          'Who will score 10+/20+ runs? - You are betting that a nominated player will score 10+/20+ runs.',
          'Who will be top bat? - You are betting on who will be the top batsman in the match. As stated in 1.6, any dead heats will be classed as a losing selection.',
          'Who will be top bat for their team? - You are betting on who will be the top batsman for their respective team. As stated in 1.6, any dead heats will be classed as a losing selection.',
          'Who will take a wicket? - You are betting on a player to take a wicket. A run out will not be classified as a wicket for the player who ran the batsman out. A ‘Mankad’ runout whereby the bowler runs out the non-striking batsman will not count as a wicket for the bowler.',
          'Who will hit a six? - You are betting on a nominated player to hit a six when batting. This must be signalled as six runs to the relevant player by the umpire and subsequently logged on any official scorecard as such. Running the six runs will not count as a six regarding this market.',
          'Who will hit a four? - You are betting on a nominated player to hit a four when batting. This must be signalled as four runs to the relevant player by the umpire and subsequently logged on any official scorecard as such. Running the four runs will not count as a four regarding this market.',
          'How many runs will a player score? - You are betting on a nominated player to score an amount of runs in their innings. If the player does not achieve the number of runs nominated, regardless of whether the player batted in the match then this selection would be a loser.',
          'How many sixes will a player hit? - You are betting on a nominated player to hit a nominated number of sixes when batting. Each six must be signalled as six runs to the relevant player by the umpire and subsequently logged on any official scorecard as such. Running the six runs will not count as a six regarding this market.',
          'How many fours will a player hit? - You are betting on a nominated player to hit a nominated number of fours when batting. Each four must be signalled as four runs to the relevant player by the umpire and subsequently logged on any official scorecard as such. Running the six runs will not count as a six regarding this market.',
          'How many wickets will a player take? - You are betting on whether a player will take the nominated number of wickets specified.',
          'Which team will get the highest opening partnership? - You are betting on which team will get the highest opening partnership score. This is the team who have the most runs at the point of the first wicket being taken.',
          'Which team will hit the most fours? - You are betting on which team will hit the most fours in the match.',
          'Which team will hit the most sixes? - You are betting on which team will hit the most sixes in the match.',
          'How many team stats? - You are betting on a nominated number of the following events for your team:',
          'Sixes',
          'Catches',
          'Wickets',
          'Which team will get the most? - You are betting on which team will get most of the following market-sets:',
          'Catches',
          'Wickets',
          'Run outs',
          'How many runs? - You are betting on the total amount of runs in the match achieved by both teams combined.',
          'How many match stats? - You are betting on a nominated number of the following events in the match:',
          'Sixes',
          'Catches',
          'Wickets',
          'What will the winning margin be? - You are betting on what the winning margin will be for each team. In the event of a reduced overs match, this market will be settled based on the official result based on Rain Rulings.',
          'How will the first wicket fall? - You are betting on the method by which the first wicket of the match will fall.',
          'What else will happen? - You are betting on the following markets:',
          'Super over - A super over, also known as a one-over eliminator, to be played in the match.',
          '50 scored in the match - A player to achieve a score of 50 or more in the match.',
          'Century scored in the match - A player to achieve a score of 100 or more in the match.',
          'Hat-trick taken in the match - A bowler to take a ‘hat-trick’ in the match. A hat-trick is when a bowler successfully dismisses three batsmen with consecutive deliveries. The deliveries may be interrupted by an over bowled by another bowler from the other end of the pitch but must be three consecutive deliveries by the individual bowler.',
          'Wicket taken in the 1st over - A wicket to be taken by the bowling team in the 1st over of the match.',
        ],
      },
      {
        type: 'heading',
        text: 'Genie Combo Special',
      },
      {
        type: 'heading',
        text: 'General rules',
      },
      {
        type: 'list',
        items: [
          'If a ball is not bowled during a match, then all bets will be void.',
          'If a match is shortened by weather, all bets will be settled according to the official result (including for limited overs matches, the result determined by the Duckworth Lewis method).',
          'In the event of a match being decided by a bowl-off or toss of the coin, all bets will be void except for those on markets that have been unconditionally determined.',
          'If a player included in any selection in the bet is not named in the official starting XI then the whole bet will be made void, regardless of the rest of the selections within the bet. If the player takes to the pitch, then all player related bets will be settled accordingly as win/loss. ‘Player A to get 1+ Six’ would be a losing selection if he participates in fielding but does not bat. ‘Player B to get 1+ Wicket’ would be a losing selection if he takes any part in the match regardless of whether he bowls. This ruling refers to any player related markets.',
          'In the case of official substitutes/impact players etc, bets containing players that are official substitutes and not in the official starting XI’s will be void.',
          'Any void selection within your bet, will deem the entire bet void.',
          'If all the selections within the bet are valid (all players involved within the bet take part within the match), any losing selection within the bet will deem the entire bet a losing bet. A winning slip must be comprised of winning selections only.',
          'Any markets ending in ‘dead heats’ will be deemed as losers. For example, if you are to bet Player A ‘Top bat for his team’ and both him and Player B are top run scorers on the joint number of runs for their team- this would constitute a loser.',
          'In the event of a batsman retiring for any reason, all relevant batting markets for this batsman will be settled on the runs at the time of their retirement.',
          'If a match is postponed before the scheduled start and is subsequently rescheduled to be played less than 24 hours (inclusive) from the originally allotted start time, all bets will stay active and will be settled upon the result of the rescheduled match. If a match is postponed before the original start date/time and is subsequently rescheduled to be played more than 24 hours from the original start time, all bets will be voided.',
          'All ‘Team Runs’ markets will stand independent of the toss result. For example, ‘Over 150 Team A Runs’ is resulted even when Team B bat first and achieve 140 runs.',
          'Penalty runs will not be included in any settlement totals.',
          'In the case of rain affected matches, where match overs are reduced in any capacity:',
          'The following minimum number of overs must be scheduled, and there must be an official result (Duckworth-Lewis counts) otherwise all bets are void, unless result can already be determined',
          'Twenty20 Matches - The full 20 overs for each team.',
          'One Day Matches - At least 40 overs for each team.',
          '100-Ball Matches - At least 80 balls for each team.',
          'T10 Matches - The full 10 overs for each team.',
          'Test Matches - All bets stand regardless of number of overs played as long as there is an official result.',
          'What are you betting on?',
          'Who will win? – You are betting on the result, e.g. Team A, Draw or Team B…',
          'Who will score 10+/20+/50+/100+ runs? – You are betting that a nominated player will score 10+/20+/50+/100+ runs.',
          'Who will be top bat? – You are betting on who will be the top batsman in the match. Any dead heats will be classed as a losing selection.',
          'Who will be top bowler? – You are betting on who will be the top bowler in the match. Any dead heats will be classed as a losing selection.',
          'Who will be top bat for their team? – You are betting on who will be the top batsman for their respective team. Any dead heats will be classed as a losing selection.',
          'Who will be top bowler for their team? – You are betting on who will be the top bowler for their respective team. Top bowler is defined as the highest number of wickets taken. Any dead heats will be classed as a losing selection.',
          'Will top match batsman score be greater than X? – You are betting on ether the score of the highest scoring individual batsman in the game will be greater than X.',
          'Will named player outscore another named player? – You are betting on a nominated player to score.',
          'Who will take a wicket? – You are betting on a player to take a wicket. A run out will not be classified as a wicket for the player who ran the batsman out. A ‘Mankad’ runout whereby the bowler runs out the non-striking batsman will not count as a wicket for the bowler.',
          'Who will hit a six? – You are betting on a nominated player to hit a six when batting. This must be signalled as six runs to the relevant player by the umpire and subsequently logged on any official scorecard as such. Running the six runs will not count as a six regarding this market.',
          'Who will take a catch? – You are betting on a nominated player to take a catch, as logged on any official scorecard.',
          'Who will hit a four? – You are betting on a nominated player to hit a four when batting. This must be signalled as four runs to the relevant player by the umpire and subsequently logged on any official scorecard as such. Running the four runs will not count as a four regarding this market.',
          'How many runs will a player score? – You are betting on a nominated player to score an amount of runs in their innings. If the player does not achieve the number of runs nominated, regardless of whether the player batted in the match then this selection would be a loser.',
          'How many sixes will a player hit? – You are betting on a nominated player to hit a nominated number of sixes when batting. Each six must be signalled as six runs to the relevant player by the umpire and subsequently logged on any official scorecard as such. Running the six runs will not count as a six regarding this market.',
          'How many fours will a player hit? – You are betting on a nominated player to hit a nominated number of fours when batting. Each four must be signalled as four runs to the relevant player by the umpire and subsequently logged on any official scorecard as such. Running the six runs will not count as a four regarding this market.',
          'How many wickets will a player take? – You are betting on whether a player will take the nominated number of wickets specified.',
          'Will a player score more than X Dream11 Fantasy points? – Will a named player earn X or more Dream11 fantasy points throughout the course of a match. Total Dream11 fantasy points will be settled on official Dream11 result.',
          'Will named player be player of the match? - Bets will be settled on the officially declared Player of the Match.',
          'Which team will get the highest opening partnership? – You are betting on which team will get the highest opening partnership score. This is the team who have the most runs at the point of the first wicket being taken.',
          'Which team will hit the most fours? – You are betting on which team will hit the most fours in the match.',
          'Which team will hit the most sixes? – You are betting on which team will hit the most sixes in the match.',
          'How many team stats? – You are betting on a nominated number of the following events for your team:',
          'Sixes',
          'Catches',
          'Wickets',
          'Which team will get the most? – You are betting on which team will get most of the following market-sets:',
          'Catches',
          'Wickets',
          'Run outs',
          'Ducks (batsman scoring 0 runs after facing at least 1 ball)',
          'How many runs? – You are betting on the total amount of runs in the match achieved by both teams combined.',
          'How many match stats? – You are betting on a nominated number of the following events in the match:',
          'Sixes',
          'Catches',
          'Wickets',
          'Ducks (batsman scoring 0 runs after facing at least 1 ball)',
          'How will the first wicket fall? – You are betting on the method by which the first wicket of the match will fall.',
          '50 scored in the match? – A player to achieve a score of 50 or more in the match.',
          'Century scored in the match? – A player to achieve a score of 100 or more in the match.',
          'Hat-trick taken in the match? – A bowler to take a ‘hat-trick’ in the match. A hat-trick is when a bowler successfully dismisses three batsmen with consecutive deliveries. The deliveries may be interrupted by an over bowled by another bowler from the other end of the pitch but must be three consecutive deliveries by the individual bowler.',
          'Wicket taken in the 1st over? – A wicket to be taken by the bowling team in the 1st over of the match.',
          'Boundary scored in the 1st match over? – Any boundary scored by the batting team in the first over of the match.',
        ],
      },
    ],
  },
  {
    name: 'Soccer',
    blocks: [
      {
        type: 'list',
        items: [
          'If the Site does not suspend a market on time for the occurrence of a Material Event, the Site reserves the right to void bets unfairly matched after the Material Event has occurred. Voiding of these bets may take place during the event or retrospectively once a game is completed.',
          'If a match has not started (or if the Site believes that a match will not have started) by 23:59 (local time) on its scheduled start date, then all bets will be void unless the Site has knowledge that the match has been rescheduled to be played within three days of its original start date.',
          'If a match starts but is later abandoned or postponed and the Site believes that the match will not have been completed by 23:59 (local time) on its scheduled start date, then all markets, with the exception of any unconditionally determined markets, will be void unless the Site has knowledge that the match has been rescheduled to be played within three days of its original start date. If the Site does have knowledge that the game will be played within three days and the game is played within three days, then all bets will stand except if the match is restarted from the beginning. If the match is restarted from the beginning then all bets matched before the market went in-play will stand, but any bets placed in-play will be void, except for any bets placed in-play on markets which have been unconditionally determined, which will stand.',
          'For Friendly matches, all bets apply to the full duration of play according to the match officials, plus any stoppage time. If a friendly match starts but is later abandoned or postponed and is not completed (i.e. the full duration of play according to match officials, plus any stoppage time) within three days of the scheduled start date, all bets will be void except for those on markets which have been unconditionally determined. In the case of ambiguity over the official result from match officials, the outcome will be determined by the Site (acting reasonably) using information from independent sources.',
          'Match odds bets apply to the full duration of play according to the match officials, plus any stoppage time. They do not include any result given after Extra Time or Penalties.',
          "If an official fixture lists different team details to those listed on the Site (for example, the team name, reserves, age group, gender, etc), then all bets matched on the affected markets will be void. In all other cases, bets will stand (including instances where a team name is listed without specifying the term 'XI' in the name). If an official fixture is shown on the Site under an incorrect competition name, then the Site reserves the right to void all bets matched on the affected markets.",
          'If a team is disqualified, thrown out or otherwise removed from a league, one of the following will apply:',
          'If this happens before the relevant season has started, all bets on all affected markets will be void (except for those on markets which have been unconditionally determined);',
          'If this happens after relevant season has started, all affected markets will stand and the team will be deemed to be relegated and all bets on that team will be settled accordingly in all relevant markets (assuming, of course, that it is not subsequently reinstated before the end of the season).',
          'The relevant season will be deemed to have started once the first league game has been played. For the purposes of this rule, markets relating to individual matches will not be deemed to be affected markets .',
          "For 'top goalscorer' markets only the goals scored in the league or competition stated in the Market Information count. For example, if a player joins a club mid-season any goals scored in a different league will not count, however goals scored for a different club in the same league will count. Own goals will not count.",
          "In markets which relate to the number of incidents to occur, such as 'number of corners', these will be determined on the basis of the number taken, rather than awarded.",
          'For markets that relate to the number of bookings given, the number of corners taken, any goalscorer or the time of a particular goal, the result will be determined by the Site (acting reasonably) using information from independent sources. In such cases, if any new information comes into the public domain within 48 hours of settlement, then the Site shall (acting reasonably) determine either: (i) whether the market should be reinstated or resettled in light of this new information; or (ii) to wait for further information before deciding whether to reinstate or resettle the market. Except where the Site has announced that it is waiting for further information, any information that comes into the public domain more than 48 hours after a market has been settled shall not be considered by the Site (regardless of whether or not such information may have led to a different result).',
          'Premium Markets (Soccer)',
          '1.Sports rules',
        ],
      },
      {
        type: 'list',
        items: [
          'Unless mentioned otherwise, the wagers are valid for 90 mins of play inclusive of interruption for any medical reasons and otherwise but excluding added time for “golden goals”, sudden death or penalty shootouts.',
          'U17 soccer games: the wagers are for 80 mins of play including interruption of medical emergencies but excluding added time for “golden goals”, sudden death or penalty shootouts.',
          'Extra time markets may be offered at the discretion of premium markets and will be labeled clearly as “Extra Time” or “ET” markets.',
          'If a match is postponed, delayed and does not (or will not) start by midnight of the scheduled date, all bets placed on the match will be void unless it has been rescheduled to be held and completed within 12 hours of the original scheduled time.',
          '●In case a match is abandoned or postponed midway, all bets on all markets associated with this match will be declared void unless the match is completed within 12 hours of the original scheduled time, bets matched prior to kickoff of the original match and bets on markets which have been unconditionally determined will stand. All other bets will be declared void. (except: in an instance where an unconditional, definitive result of a market has already been determined before the abandonment, eg: first goalscorer, time of first goal or half time result)',
          'With regard to handicap wagering, the “-” sign indicates the favourite (like major North American sports)',
          'Sometimes, a team is given two handicap values. If they can overcome both, the player gets a maximum return on the stake. When a handicap is made of two parts such as -0.0/0.5, or +1.0/1.5, it means that the bet is split evenly between the two handicaps. So if you back Team A +1.0/1.5 at $100, you are effectively betting $50 on Team A +1.0 and $50 on Team A +1.5. The market is similar to all markets in that you put up offers and take odds in the same way. However, since Asian Handicap betting rules are more complex, it is not possible to display the profit and loss on this market. As on all markets, when you place a bet money will be reserved from your account to cover your maximum possible liability on the market.',
          'For Totals (over/under) wagering, matches must be completed or all the wagers will be canceled and refunded.',
          'In the beginning of a live betting match, the markets selected to go live will remain open and the customers will be able to bet on them in-running. In a live Asian handicap bet where current scores or results are updated and displayed during the in-running event, the settlement of a bet is determined by the result of the final score (including handicap) at the conclusion of the match or Period Betting (depending on the type of bet), minus the current score at the time of placing and accepting the bet. This is only applicable to handicap markets. Settlement of the bets on total markets and the 1X2 market is determined by the result of the final score of the conclusion of the match or Period Betting (depending on the type of bet)',
          'MARKET RULES',
        ],
      },
      {
        type: 'paragraph',
        text: 'Types of bets',
      },
      {
        type: 'heading',
        text: 'Single',
      },
      {
        type: 'paragraph',
        text: 'Premium Markets offer single bets only. You can bet on one single outcome or on multiple single outcomes at a time. A single bet is a bet on one selection in one event. The selection must be successful in order to get a return.',
      },
      {
        type: 'heading',
        text: 'Live betting market administration',
      },
      {
        type: 'list',
        items: [
          'In running (live) bets are only available for the sports designated as live betting markets by Premium Markets, only with respect to the matches indicated as “live” with the live betting icon.',
          'A live bet is one where the end user is permitted to place a bet during an ongoing match or event upto such time as the operator ceases betting on that match/ event.',
          'If and when there is a technical difficulty including issues with changes to the data feed used to manage an event, Premium Market reserves the right to suspend a live market till these issues can be resolved or to decide against offering live betting on the market. In these circumstances, Premium Market accepts no liability for a customer’s inability to trade positions.',
          'Customers please note that broadcasts described as ‘live’ may sometimes be delayed, the extent of the delay varying as per the broadcaster.',
          'In a live bet for Asian Handicap bets where the current scores/ results are updated and displayed during the event, the settlement of a bet is determined by the result of the final score (including handicap) at the end of the match or Period Betting (depending on type of bet) minus the current score at the time of placing and accepting the bet. This is applicable to handicap markets only. The settlement of bets on total markets and 1X2 market is determined by the result of the final score at end of a match or Period Betting (depending on type of bet).',
          'Selected markets may be offered for betting at the sole discretion of the operator. The operator does not acknowledge or accept any liability whatsoever if it is not possible to place a bet or if the live score update is incorrect. It is the scores/ results displayed at the conclusion of the match that are valid.',
          'At any given time, it is the End User’s responsibility to be aware of the score and are advised to verify the match status before placing their bets.',
          'Unless otherwise stated in the specific Sports Betting rules, any information statistic or editorial (eg: scores, timers, results) displayed on the site during a live game situation are purely for general information and must not be relied upon for betting purposes.',
          'As with non-live bets, the winner of an event will be determined at the conclusion of the event. Protested, appealed or overturned decisions will not be recognised for wagering purposes and subsequent changes to the results will not affect the outcome of the bet.',
          'Premium Markets reserve the right to suspend a market or not accept bets at any time without notice.',
          'When a market is suspended, any bets placed on that market may be rejected at the Operator’s discretion. Any bets accepted prior to the suspension or cessation of the live market will stand while any bets placed after live betting has ceased will not be accepted unless otherwise stated in the specific sports betting rules.',
          'During live bet conditions, bet placed will remain in a bet processing status during specific high risk/ danger moments in a match. Such bets may take time to be processed until the bet is either accepted or rejected by the Operator.',
          'If/when the operator has reason to believe/ suspect that a live bet has been placed after the outcome of a live event is declared or if delayed ‘live’ television coverage results in a live bet being placed at the incorrect price (odds) after the selected participant has gained advantage (to be determined at the operator’s sole discretion), the operator is entitled to void the bet without any liability to provide a reason.',
          'In the event of any technical malfunction including crashing of the website or a downtime which hinders, delays or prevents the operator from accessing the website to update the score, odds or handicap, the operator reserves the right to cancel all bets placed at the time of incident.',
          'With regard to live betting, the general rules concerning result evaluation apply. Where a live event is interrupted in the course of play causing the event to be postponed or abandoned, any bets accepted on such events that aren’t resumed within 24 hours of the event commencement time (unless specifically provided for in the specific sports betting rules) shall be void. The exception will be for the bets that have been unconditionally determined before the actual interruption of play. In such circumstances, bets will be valid.',
        ],
      },
      {
        type: 'heading',
        text: 'Bet placement and Fills',
      },
      {
        type: 'list',
        items: [
          'If a bet is only partially matched, the remainder of the bet will be returned to your account. It will not be resubmitted automatically.',
          'Rounding off of bet stakes is done at the fourth decimal point. All the stakes are rounded down and any remaining increments are assigned to a common pool and netted against client processing costs.',
        ],
      },
      {
        type: 'heading',
        text: 'Event Scheduling, Grading and Settlement',
      },
      {
        type: 'list',
        items: [
          'Events are settled based on the reported results as provided by the designated data providers. Markets on events postponed for more than 24 hours or relocated somewhere else will be canceled and all client funds will be returned.',
          'Official results for events overturned due to subsequent protest, appeal or other judgments stand as originally reported.',
          'Unless stated otherwise, all markets for an event are generally graded together at the time of the event completion rather than the time a result is available.',
          'Las Vegas rules will apply to any rule or wager not covered by the rules and regulations mentioned here.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Genie Bet Markets',
      },
      {
        type: 'heading',
        text: 'General Football Betting Rules',
      },
      {
        type: 'list',
        items: [
          'Genie Bet placed on Football apply to 90 minutes plus injury time, unless it is explicitly stated that the bet applies to Extra-time and/or Penalties. For all bets containing such wording, the remaining selections in the bet will be settled on the match [i] (90 minutes plus injury time) result, unless stated otherwise. Match officials determine whether the full 90 minutes and injury time is to be played or has been played, all bets are active unless the match is deemed as abandoned (please refer to 1.7).',
          'Any reference to ‘bet’ refers to the entire contents of a Genie Bet betslip. Any reference to a ‘selection’ is in reference to one selection within the related bet. Genie Bet is the aggregate bet compromised of all constituent selections.',
          'If a player in the bet does not take any part in the match, then the whole bet will be made void, regardless of the rest of the selections within the bet. This rule refers to any player related markets involving both goals and cards. Please refer to section 2 for period related player selections.',
          'If all the selections within the bet are valid (all players involved within the bet take part within the match), any losing selection within the bet will deem the entire bet a losing bet.',
          'For any obvious pricing errors, we reserve the right to cancel/void any bets placed at that wrong price. We also reserve the right to cancel/void any bets on events where the venue is changed after the publication of odds.',
          'All markets will be settled on the result of the match on the day that it is played and completed. Any results that are changed retrospectively, for example: dubious goals panel reviews, results reversed for ineligible players, will not alter the settlement of the market.',
          'If an event is abandoned, any selections where the outcome has already been decided e.g. half- time result or first team to score, will stand. All other selections will be made void regardless of the score-line at the time of abandonment. Abandoned matches will be deemed to be matches which do not reach their natural conclusion by midnight local time. Matches where a referee removes the players from the field of play for a temporary period, but the remaining minutes of play take place by midnight local time on that same day, will not be deemed as abandoned.',
          'If an event is postponed before the kick off and subsequently rescheduled to be played less than 48 hours from the original kick off, all bets will stay active and will be settled upon the result of the rescheduled event. If an event is postponed before the kick-off and subsequently rescheduled to be played more than 48 hours from the original kick off, all bets will be voided.',
          'Any event where the kick-off date/time has been altered well in advance (e.g. to accommodate live TV or to ease fixture congestion) will not be classed as postponed.',
          'For matches played at a neutral venue, all bets will still count regardless of the order the teams are listed and whether we have indicated it is as being played at a neutral venue (except in the situation of an obvious pricing error, please refer to 1.3).',
        ],
      },
      {
        type: 'heading',
        text: 'Bet Period Rules',
      },
      {
        type: 'list',
        items: [
          'All below periods (2.2-2.7) are periods that can be taken with markets (3.1-3.22). For example, a bet containing: 90mins (2.2) period with Who will win? (3.1), you are betting on the result over the entirety of the match (90 mins plus injury time).',
          '90 mins – This refers to the entirety of the match. All bets involving 90 min selections apply to 90 minutes plus injury time. Match officials determine whether the full 90 minutes and injury time is to be played or has been played. Any event occurring before the official start of the match, during the half time break (any time after the whistle for half time and before the start of the second half) or after the final whistle do not count.',
          '1st 10 mins – This refers to the first 10 minutes of the match (00:00 and 09:59). For example, a corner awarded in this period but not taken until after 10:00 will not count. Any event that occurs 10:00 or later within the match will not count. Any event occurring before the official start of the match does not count.',
          '- 1st half – This refers to the first half of the match only, including any injury time minutes played within it. Any event occurring before the official start of the match or during the half time break (any time after the whistle for half time) will not count.',
          '- 2nd half – This refers to the second half of the match only, including any injury time minutes played within it. Any event occurring before the second half (first half or during the half time break) or after the final whistle will not count.',
          '- Each half – This refers to an event happening in both halves of the match. If the chosen event happens in neither half or within only one of the halves this will be deemed a losing selection. Any event occurring before the official start of the match or during the half time break (any time after the whistle for half time and before the start of the second half) or after the final whistle will not count.',
        ],
      },
      {
        type: 'list',
        items: [
          '• For any ‘each half’ period player related bets, if the player is to participate in any part of the first half then this selection will stand. If they are not to participate in the first half, then this selection will be voided.',
          '- Either half – This refers to an event happening in one, or both halves of the match. If the chosen event doesn’t happen within the match this will be deemed a losing selection. Any event occurring before the official start of the match, during the half time break (any time after the whistle for half time and before the start of the second half) or after the final whistle will not count. • For any player related bets in relation with ‘either half’, if the player participates at any point in the match then this selection will stand. For example, for a player to score either half, if they score in the first half but do not play in the second half, this will be a winning selection. If they are not to participate in the match at all then this selection will be voided.',
        ],
      },
      {
        type: 'heading',
        text: 'Bet Type Settlement Rules',
      },
      {
        type: 'list',
        items: [
          'Who will win? – You are betting on the result, e.g. Team A, Draw or Team B.',
          'Who will score? – You are betting on whether a nominated player will score a goal.',
        ],
      },
      {
        type: 'paragraph',
        text: '• In abandoned matches, any player who has already scored at the time of abandonment will be settled as a winner (in relation to this market).',
      },
      {
        type: 'paragraph',
        text: '• If the named player does not take part in the match, bets on that player will be made void. If the player takes any part in the match, bets will stand.',
      },
      {
        type: 'list',
        items: [
          '• Own goals do not count.',
          'Who will get carded? – You are betting on whether the nominated player will receive a Yellow or Red Card. Only cards shown to players currently on the pitch within the match will count. Cards shown to managers, players on the bench or after the match do not count. If the player does not play, bets taken on the player will be made void.',
          'How many corners? – You are betting on whether the total number of corners will be above or below the numbers quoted. Only corners that are taken will count. Corners that are indicated as given but subsequently not taken will not count. If a corner is re-taken, it will only count as one corner. Extra-time does not count towards the total.',
          'How many booking points? – You are betting on whether the total number of booking points is above or below the stated total. Extra-time does not count towards the total nor do booking points received before kick-off and/or after the final whistle. Only cards shown to players currently on the pitch will count. Cards shown to managers or substitutes do not count towards the total.',
        ],
      },
      {
        type: 'list',
        items: [
          '• Yellow Card = 10 & Red Card = 25. If a player receives 2 yellow cards and is consequently shown a red card, the player receives a total of 35 booking points.',
          'How many cards? – You are betting on whether total number of cards is above, below or exactly the stated total. Extra-time does not count towards the total nor do booking points received before kick-off and/or after the final whistle. Only cards shown to players currently on the pitch will count. Cards shown to managers or substitutes do not count towards the total.',
        ],
      },
      {
        type: 'list',
        items: [
          '• Yellow Card = 1 & Red Card = 2. If a player receives 2 yellow cards and is consequently shown a red card, the player receives a total of 3 cards. No player can receive more than 3 cards for settlement purposes. For example, a player receiving a yellow card then a straight red card receives 3 cards for settlement purposes. A player receiving two yellows and consequently a red card receives 3 cards for settlement purposes, also. A straight red on its own counts as 2 cards for settlement purposes.',
          'Will both teams score? – You are betting on whether both teams will score at least one goal each.',
          'What will the score be? – You are betting on what the score will be.',
          'How many goals? – You are betting on how many goals will be scored.',
        ],
      },
      {
        type: 'list',
        items: [
          '• Whether the total number of goals will be above or below (over/under) the stated total. Exactly - How many goals exactly will be scored in the match, e.g. no goals, exactly 1 goal etc.',
          'What else will happen? – You are betting on whether a nominated match event will occur (within 90 minutes plus injury time, Extra-Time and/or Penalties do not count), including:',
          'Penalty awarded - Whether a penalty will be taken (and subsequently missed/scored). Penalties awarded but rescinded, for any reason, and subsequently are not taken will not be deemed a winning selection.',
          'Penalty missed - Whether a penalty will be missed. This is any penalty taken that does not result in a goal from that kick directly. If a penalty is ordered to be retaken, the original penalty will not count towards any official settlement. Only a completed penalty outcome is applicable. If a penalty rebounds from either the woodwork or the goalkeeper and is touched again before a goal is awarded, this will be deemed as a miss.',
          'Penalty scored - Whether a penalty will be scored. This is any penalty taken that results in a goal directly from this kick. If a penalty rebounds from either the woodwork or the goalkeeper and is touched again before a goal is awarded, this will be deemed as a miss. Penalties awarded but rescinded and subsequently not taken will not be deemed a winning selection.',
          '2+ penalties awarded - Whether two, or more, penalties will be taken (and subsequently missed/scored). Penalties awarded but rescinded and subsequently not taken will not be deemed as a penalty awarded.',
          '2+ penalties scored - Whether two, or more, penalties will be scored. Penalties scored but ordered to be retaken, the original penalty will not count.',
          'Free-kick goal - Whether a free kick will be scored. Any bets involving free-kick goals must be scored directly from a free-kick. Penalties do not count. The player taking the free kick must be the scorer of the goal.',
          'Header goal - Whether a header will be scored over the course of the match. A headed goal is a goal that is classed as coming off the player’s head or shoulder, whether it is intentional or not. Own goals are excluded.',
          'Outside box goal - Whether a goal will be scored from outside of the 18-yard box/penalty area). Own goals are excluded, any other method of goal scored from outside of the penalty area will count, including free kicks.',
          'Own goal - Whether an own goal will be scored.',
          'Sending off - Whether a player is sent off. Only cards awarded once the player is active in the match will count. Any cards shown after the final whistle do not count. A player to be sent off is settled on any active player that receives a red card, whether that is a straight red card or because of two yellow cards. If the red card is retracted, by VAR or otherwise, then this will not count as a winning selection.',
          'Woodwork - Whether the frame of the goal is hit during active play. Instances where the ball hits the woodwork which result directly in a goal do not count as woodwork being hit.',
          'Go to extra time – Whether the match will go to extra-time after the 90 minutes, in applicable matches where extra-time can be played.',
          'Go to penalties – Whether the match will go to penalties in applicable matches where this can happen. In all other scenarios other than when this is achieved, the selection would be a losing one.',
          'How many team goals? – You are betting on how many goals a nominated team will score, including:',
          'How many team goals - Whether the total number of team goals in the match will be above or below the stated total.',
          'How many goals exactly the nominated team will score in the match, e.g. No Goals, Team A Exactly 1 Goal, Team B Exactly 3 Goals etc. (own goals are included).',
          'How many goals will a team win by? – You are betting on by what margin a nominated team will win.',
          'How many team booking points? – You are betting on whether the total number of booking points for your nominated team/teams is above or below the stated total. Only cards shown to players currently on the pitch will count. Cards shown to managers or substitutes do not count towards the total. Neither cards shown after the final whistle nor cards shown in extra-time count towards the total.',
        ],
      },
      {
        type: 'list',
        items: [
          '• Yellow Card = 10 & Red Card = 25. If a player receives 2 yellow cards and is therefore subsequently shown a red card, they receive a total of 35 booking points.',
          'How many team corners? – You are betting on whether the total number of corners taken by your nominated team/teams will be above or below the numbers quoted.',
        ],
      },
      {
        type: 'list',
        items: [
          '• Only corners that are taken will count. Corners that are indicated as given but subsequently not taken will not count. If a corner is re-taken, it will only count as one corner. Extra-time does not count towards the total.',
          'What else will happen to teams? – You are betting on whether a nominated match event will occur to a nominated team (within 90 minutes plus injury time, Extra-Time and/or Penalties do not count), including:',
          'Team penalty taken - Whether a penalty will be taken over by your nominated team. Penalties awarded but rescinded and subsequently not taken will not be deemed a winning selection. Only a completed penalty outcome is applicable.',
          'Team penalty missed - Whether a penalty will be missed by your nominated team. This is any penalty taken that does not result in a goal from that kick by the nominated team. Missed penalties that are then re-taken do not count. Only a completed penalty outcome is applicable. If a penalty rebounds from either the woodwork or the goalkeeper and is touched again before a goal is awarded, this will be deemed as a miss.',
          'Team penalty scored - Whether a penalty will be scored by your nominated team. If a penalty rebounds from either the woodwork or the goalkeeper and is touched again before a goal is awarded, this will be deemed as a miss. Penalties scored but ordered to be retaken, the original penalty will not count.',
          'Team 2+ penalties awarded - Whether two, or more, penalties will be taken by your nominated team. Penalties awarded but rescinded and subsequently not taken will not be deemed as a penalty awarded.',
          'Team 2+ penalties scored - Whether two, or more, penalties will be scored by your nominated team. Penalties scored but ordered to be retaken, the original penalty will not count.',
          'Team free-kick goal - Whether a free kick will be scored by your nominated team. Any bets involving free-kick goals must be scored directly from a free-kick. Penalties do not count.',
          'Team header goal - Whether a header will be scored by your nominated team. A headed goal is a goal that is classed as coming off the player’s head or shoulder, whether it is intentional or not. Own goals are excluded.',
          'Team outside box goal - Whether a goal will be scored from outside of the 18-yard box/penalty area by your nominated team. Own goals are excluded. Any goal from outside of the box will be classed as a winner, intentional or not. Free kicks are included.',
          'Team sending off - Whether a player, for your nominated team only, is sent off. Only cards awarded once the player is active in the match will count. Any cards shown after the final whistle do not count. A player to be sent off is settled on any active player that receives a red card, whether that is a straight red card or automatically resulting from 2 yellow cards.',
          'Team clean sheet - Whether your nominated team will keep a clean sheet. For example, 0-0, 1-0 to your team, 2-0 to your team etc. would be winning selections.',
          'First team to score – Which team will score the first goal. Rescinded and/or disallowed goals do not count, only official goals count. If no goal is scored in the match, this market will be resulted as a loser.',
          'Last team to score - Which team will score the last goal. Rescinded and/or disallowed goals do not count, only official goals count. If no goal is scored in the match, this market will be resulted as a loser.',
          'First corner – Which team will be awarded and subsequently take the first corner. If no corners are awarded in the specified period, this would be a losing selection.',
          'Last corner – Which team will be awarded and subsequently take the last corner of the match. If no corners are awarded in the specified period, this would be a losing selection.',
          'Most corners – Which team will take the most corners in the match. If the match corner count is level at full-time, the selection will be a losing one. Your nominated team needs to get more than the opponents for this to be a winning selection.',
          'First card - Which team will be awarded the first card, yellow or red, in the match. If no cards are awarded in the specified period, this would be a losing selection.',
          'Last card - Which team will be awarded the last card, yellow or red, in the match. If no cards are awarded in the specified period, this would be a losing selection.',
          'Most booking points – Which team will receive the most booking points in the match. If no booking points are awarded (no cards shown) in the match, this will be resulted as a loser. Your nominated team must receive more booking points than the opponent for this to be a winning selection.',
        ],
      },
      {
        type: 'list',
        items: [
          '• Yellow Card = 10 & Red Card = 25. If a player receives 2 yellow cards and is therefore subsequently shown a red card, they receive a total of 35 booking points.',
          'Most cards - Which team will receive the most cards in the match. If no cards are shown in the match, this will be resulted as a loser. Your nominated team must receive more cards than the opponent for this to be a winning selection.',
          '• Yellow Card = 1 card & Red Card = 2 cards. If a player receives 2 yellow cards and is therefore subsequently shown a red card, they receive a total of 3 cards. The maximum cards one player can receive is 3. A straight red card equates to 2 cards.',
          'Which player will score first/last? – You are betting on which player will score the first/last goal within the match.',
        ],
      },
      {
        type: 'paragraph',
        text: '• Bets will be settled according to which player scores the first/last goal for their own team during the match.',
      },
      {
        type: 'paragraph',
        text: '• Own goals do not count. For example, if you have bet a player to score the first goal in the match and the first goal was an own goal, then the bet will be settled on the next goal that is scored. In this same scenario the scorer of the first goal, which is not an own goal, will be settled as the first goal scorer.',
      },
      {
        type: 'paragraph',
        text: '• In relation to ‘Which player will score first’, if your player has not participated in the match at the point the first goal is scored, selections will be made void.',
      },
      {
        type: 'paragraph',
        text: '• In relation to ‘Which player will score last’, If your player has participated in the match before or during the time the last goal is scored, related selections will stand.',
      },
      {
        type: 'paragraph',
        text: '• If no goal is scored in the match, or only own goals have been scored in the match, any selections on a player to score first or last will be resulted as losing selections, if they have participated in the relevant time-frame as stated in the above two points.',
      },
      {
        type: 'list',
        items: [
          'How many player goals? – You are betting on whether the nominated player will score 1+/2+ or 3+ goals in the match. Own goals are excluded.',
          'How will a player score? – You are betting on the method by which the nominated player will score, with the following options available (own goals are excluded for all):',
          'Header – the nominated player scores a goal that is classed as coming off the player’s head or shoulder, whether it is intentional or not.',
          'Free Kick - the nominated player scores a direct free kick for their own team.',
          'Outside of the box – the nominated player scores from outside of the 18-yard penalty area for their own team. Free kick scored from outside of the box counts as a winning selection.',
          'Penalty – the nominated player scores a penalty for their own team. The goal must be scored directly from this penalty. A re-bound from a penalty will not be classified as a goal scored by penalty.',
          'Who will get carded or sent off? – You are betting on (for the carded element) whether a nominated player will receive a yellow or red card.',
        ],
      },
      {
        type: 'paragraph',
        text: '• You are betting on (for the sent off element) whether a nominated player will receive a red card. Only cards awarded once the player is active in the match will count. Any cards shown after the final whistle or during the half time period do not count. A player to be sent off is settled on any active player that receives a red card, whether that is a straight red card or 2 yellow cards and is therefore subsequently shown a red card.',
      },
      {
        type: 'list',
        items: [
          '• Cards shown before kick-off, during the half time interval or after full time will not count. Cards shown to players or officials who do not constitute active on-field players do not count.',
          'First player carded – Which player will be awarded the first card, yellow or red, in the match. If no cards are awarded in the specified period, these selections will be losing selections.',
          'First team player carded – Which player will be awarded the first card, yellow or red, for their team only in the match. If no cards are awarded in the specified period, these selections will be losing selections.',
          'What is the double chance? – You are betting on the match (or specified period) ending in one of the two displayed outcomes. For example, Team A/Draw would require the match (or specified period) to end with Team A winning, or a draw in order to be a winning selection.',
          'Who will be ahead at half-time/full-time – You are betting on the result of the match at half- time and at full-time, both need to be correct in order to be a winning selection.',
          'How many team cards? – You are betting on the number of cards for the nominated team during the match. Only cards shown to players on the pitch during active periods of the match will count, cards shown to managers or substitutes do not count.',
        ],
      },
      {
        type: 'paragraph',
        text: '• Only one yellow card will count for a second bookable offence. Two yellows that consequently lead to a red card will count as three cards total. The same applies for a yellow card followed by a straight red card. The maximum card count one player can be issued with is three.',
      },
      {
        type: 'paragraph',
        text: '• Cards shown before kick-off, during the half time interval or after full time will not count. Cards shown to players or officials who do not constitute active on-field players do not count.',
      },
      {
        type: 'list',
        items: [
          'How will a team win? – You are betting on different markets relating to how a team will win,including:',
          'Winning margin - By what margin the nominated team will win by.',
          'Win to nil - Whether the nominated team wins to nil. For example, your nominated team winning 1-0, 2-0 etc. would result in this being a winning selection.',
          'Win from behind - Whether the nominated team wins the match (or specified period) from behind.',
          'Win in extra-time - Whether your nominated team wins the tie in extra-time. To be a winning selection your team must win the extra-time period (2 x 15 minutes plus injury time unless otherwise stated). If the match does not go to extra-time this will be a losing selection. If a fixture is postponed, normal postponed match rules apply. If a fixture is abandoned, normal abandoned match rules apply.',
          'Win on penalties - Whether your nominated team wins the tie after penalties. Bets are settled only on fixtures that go to penalties. If the match does not go to penalties this will be a losing selection. If a fixture is postponed, normal postponed match rules apply. If a fixture is abandoned, normal abandoned match rules apply.',
          'Qualify - Whether your nominated team qualifies to the next round of the next round of fixtures in the specified tournament/cup/league. If a fixture is postponed normal postponed match rules apply. If a fixture is abandoned normal abandoned match rules apply. In the event of a forfeit or bye for either team, please refer to the postponed rules (1.8).',
        ],
      },
      {
        type: 'paragraph',
        text: '[i] Match refers to 90 minutes plus injury time, unless it is explicitly stated that the bet applies to Extra-time and/or Penalties. Match officials determine whether the full 90 minutes and injury time has been played.',
      },
      {
        type: 'paragraph',
        text: '[i] Active (in a match context) refers to periods of play within the match. Before the official start of the match, after the whistle for half-time up until the official start of the second half, and after the final whistle will not count as active periods. Active in reference to a player refers to a player on the pitch during the relevant periods of play within the match.',
      },
    ],
  },
  {
    name: 'Tennis',
    blocks: [
      {
        type: 'heading',
        text: 'General / Exchange Markets',
      },
      {
        type: 'list',
        items: [
          'If a player or pairing retires or is disqualified in any match, the player or pairing progressing to the next round (or winning the tournament in the case of a final) will be deemed the winner. However if less than one set has been completed at the time of the retirement or disqualification then all bets relating to that individual match will be void.',
          'All bets will stand regardless of changes to scheduled venues, including any changes to a different type of surface.',
          "If the scheduled duration of a match is reduced or increased in the number of games/sets required to win, all bets will be void except for those on markets which have been unconditionally determined. Please note that this does not apply to 'Match Odds' or 'Set Winner' markets on Davis Cup matches or 'dead rubber' matches that have been shortened from five sets to three sets after the market has been loaded, provided that the match has been shortened in accordance with the competition's rules.",
          'Where markets are offered on individual games or sets within a match, a retirement or disqualification during a game or set will render bets on that game or set market and all individual game or set markets void except those on markets which have been unconditionally determined.',
          'Fancy Markets',
          'Retirement or Disqualification:',
        ],
      },
      {
        type: 'heading',
        text: '1. Head to Head Matchups:',
      },
      {
        type: 'list',
        items: [
          'One full set must be completed for Money Line wagers to stand. If less than 1 set is completed, all Money Line wagers will be considered void. The winner of the match is the participant declared the victor by the umpire of the match.',
          'Example: Nadal trails 0-6, 0-2 vs Djokovic and Djokovic is forced to retire due to injury (or disqualification). All money line wagers stand. Nadal is declared the winner while Djokovic is deemed the loser. All other bets on the Spread, total, team total and sets betting will be void regardless of current score.',
          'If a player retires before the 1st set is completed, all wagers on the match will be considered void.',
          'Example: Nadal leads 2-0 vs Djokovic who retires due to injury. All wagers considered void.',
        ],
      },
      {
        type: 'heading',
        text: '2. First Set Betting:',
      },
      {
        type: 'paragraph',
        text: 'If the first set is not completed because of a player retirement or disqualification, all bets on the match will be considered void. Such wagers will be cancelled and the monies refunded. If the first set in a match is completed, the wagers are graded and will stand on that line.',
      },
      {
        type: 'heading',
        text: '3. Sets Betting: (Set Handicap)',
      },
      {
        type: 'list',
        items: [
          'If a tennis match is not completed because of a player retirement or disqualification, all Set betting wagers will be considered void. Such wagers will be cancelled and the monies refunded.',
          'Example: If we offer Player A (-1.5 sets or -2.5 sets) vs Player B (+1.5 sets or +2.5 sets) the match must be completed. If the match is not completed, wagers on that line are void. If we offer Player A to win exactly 2 sets to 1 or Player B to win exactly 2 sets to 1, those lines would be cancelled and refunded in the case of a retirement as well.',
        ],
      },
      {
        type: 'heading',
        text: '4. Handicap and Total Games Betting: (Match Totals)',
      },
      {
        type: 'paragraph',
        text: 'If a tennis match is not completed because of a player retirement or disqualification, all Handicap and Total Games bets will be considered void, regardless of the score of the match. Such wagers will be cancelled and the monies refunded.',
      },
      {
        type: 'heading',
        text: '5. Proposition Betting: (To Win Set)',
      },
      {
        type: 'paragraph',
        text: 'If a tennis match is not completed because of a player retirement or disqualification, all proposition wagers will be considered void. Such wagers will be cancelled and the monies refunded, with some exceptions pertaining to propositions that require the completion of an individual set.',
      },
      {
        type: 'heading',
        text: 'Example: To Win 1st Set (Must Complete 1st Set)',
      },
      {
        type: 'heading',
        text: '6. Team Total Betting: (Player Totals)',
      },
      {
        type: 'list',
        items: [
          'If a match ends with a player retirement, the team total bets for each individual player will be voided and graded as no action. A match must be completed for team total bets to be graded as action.',
          'If one of the players does not start the match, or tournament, all team total bets associated with that match will be graded as no action.',
        ],
      },
      {
        type: 'heading',
        text: '7. Total Match Single Digit Scores by Player',
      },
      {
        type: 'list',
        items: [
          'Duck outs Not Considered in this Event.',
          "If Not out Batsman/Injured Batsman facing One Legal Delivery and nothing scored ('0') means Considered as Single Digit.",
        ],
      },
      {
        type: 'heading',
        text: 'Delay or Suspension:',
      },
      {
        type: 'paragraph',
        text: 'If a tennis match is completed, without retirement or disqualification, all wagers stand as written. A delay in the start of a match will not affect the standing of wagers, nor will a suspension, as long as play is resumed and the match completed.',
      },
      {
        type: 'heading',
        text: 'Pro Set:',
      },
      {
        type: 'list',
        items: [
          'If a match is decided on a Pro Set, instead of the normal length of the match, all wagers are refunded except wagers on the 1st set line.',
          'If a match plays with a super tie-break as or is switched to having a super tie-break, then all wagers will be refunded on that match except for the 1st set winner and money line winner. The 1st set winner will have action and will be graded as normal.',
        ],
      },
      {
        type: 'heading',
        text: 'Change of Venue or Playing Surface:',
      },
      {
        type: 'paragraph',
        text: 'All bets stand regardless of any change of venue, court surface, changing from indoors to outdoors and vice versa',
      },
      {
        type: 'heading',
        text: 'Davis and Federation Cup:',
      },
      {
        type: 'list',
        items: [
          'All bets stand regardless of any change of venue, court surface, changing from indoors to outdoors and vice versa.',
          'Example: A match is scheduled for 5 sets, but only 3 sets can be played because of weather. The leader at the end of 3 sets would be declared the winner of the match. All wagers are refunded except wagers on the 1st set winner line.',
          'Live Betting (All pre-game rules apply to live wagering in addition to):',
          'The next point must be played for wagers to have action. If either player retires before the next point is played, all wagers taken since the last point are refunded.',
          'If the first set is not completed, all bets on the outcome of the match (spread, money line, next set and total) will be void. All bets on a specific game will stand, provided that game was completed in its entirety.',
          'Individual Sets Betting: If the stated set is not completed, all live wagers will be voided.',
          'Handicap and Total Games Betting: If a tennis match is not completed because of a player retirement or disqualification, all live wagers on Handicap and Total Games will be voided. The wagers will be cancelled and the monies refunded. Note this also applies to live wagers on lines such as: Rafael Nadal to win Set 2 or Novak Djokovic to win Set 3.',
          'When betting on an individual game, only the score of that specific game is taken into consideration to determine the winner of the game. If the stated game is not completed, all live wagers on the game will be voided.',
          'For example, when wagering on A. Murray Game 5 of Set 1, the winner of game 5 will determine the winner of this bet.',
          'If any subsequent games are not played, bets on those specific games will be void.',
        ],
      },
    ],
  },
  // {
  //   "name": "Greyhound racing",
  //   "blocks": [
  //     {
  //       "type": "list",
  //       "items": [
  //         "All bets (excluding those struck on ante-post and Australian licensed markets) are placed on trap numbers. Greyhound names are displayed for information purposes only.",
  //         "Markets will be determined according to the official result at the time the track gives the result green light status, either in the form of an announcement or by display. Subsequent disqualifications, appeals or amendments to the result will be disregarded.",
  //         "If a non-runner or reserve runner is declared, then all bets prior to the update of the market on the Site will be void and all unmatched bets including 'Take SP' and 'keep' bets will be cancelled (except for certain SP bets as set out in Paragraph 10.5 of Part B above).",
  //         "If there are no finishers in any race or any race is declared void before the official result is declared then all bets will be void.",
  //         "If the scheduled venue is changed after the market has been loaded by the Site, all bets will be void."
  //       ]
  //     },
  //     {
  //       "type": "heading",
  //       "text": "Australian Specific Non-Runner Rules"
  //     },
  //     {
  //       "type": "list",
  //       "items": [
  //         "Notwithstanding the above, the following rules apply to declared non-runners in Australian greyhound markets.",
  //         "If a greyhound becomes a notified non runner after the market is loaded but prior to the commencement of the race it will be removed and all bets on the market, matched prior to the update of the market on the Site, will be voided.",
  //         "If, following the completion of a race, the stewards declare a greyhound a non-runner, the Site will resettle the market and will void all bets that were placed on that runner only. The Site will then apply a reduction factor to all bets placed on the winner (or placegetters in the case of place markets) based on that runner's weighted average price."
  //       ]
  //     }
  //   ]
  // },
  {
    name: 'Horseracing',
    blocks: [
      {
        type: 'heading',
        text: 'General',
      },
      {
        type: 'list',
        items: [
          "All individual race markets will be determined according to the official result at the time of the 'weigh-in' announcement (or equivalent). Subsequent disqualifications, appeals or amendments to the result will be disregarded.",
          'If a race is abandoned or otherwise declared void, or in the event of a walkover, all bets on that race will be void.',
          'If the scheduled venue is changed after the market has been loaded by the Site, all bets will be void.',
          'Where a race does not take part on its scheduled day, all bets will be void.',
          'If a scheduled surface type is changed (e.g. turf to dirt) all bets will stand.',
          "Horseracing Exchange Multiples are based on the Site's 'day of the race' markets (and not the Site's ante-post markets). The Site's horseracing ante-post rules do not therefore apply in relation to horseracing Exchange Multiples.",
        ],
      },
      {
        type: 'heading',
        text: 'Binary',
      },
      {
        type: 'list',
        items: [
          "All session's bets will be confirmed at market rate only.",
          "All session's settlement price means result can be checked from exchange's official sites.",
          "All session's result will be settlement price provided by NSE after market closing price.",
          "We will round off the closing price, Ex: NSE Closing Price is Rs. 110.15 then our Portal's Closing Price will be Rs. 110. If the closing price is 110.50 then our portal's Closing Price will be Rs. 111.",
          'Every product has two types of prices SPOT and FUTURE. We provide only SPOT price of NSE in Binary Session. You can check it from the official website of that product.',
          "Session's timings : NFY, B-NFY, AXS, ICI, RIL, SBI, TT STL - Monday to Friday 10:00 a.m. to 2:30 p.m.",
        ],
      },
      {
        type: 'heading',
        text: 'The Site Non-Runner Rule',
      },
      {
        type: 'list',
        items: [
          "The Site's non-runner rule relates to the adjustment of odds on bets already matched when a horse in a race is declared a non-runner. In order to make the adjustment the Site applies a reduction factor to the remaining runners. The reduction factor allocated to a non-runner is a calculation (the details of which are described below) of that horse's chances of winning (or being placed, etc as appropriate) and is applied to bets already matched on the other runners in the relevant market or markets.",
          "Any horse listed when the relevant market is loaded which does not subsequently come under starter's orders is deemed to be a non-runner.",
          "When the market is loaded each horse is given a 'reduction factor', based on a forecast price, which is expressed as a percentage. These reduction factors may be updated periodically at the discretion of the Site based on trading in the market, but after approximately 15 minutes (approximately 5 minutes for Australian and US markets) from the scheduled 'off' time of a given race, they will be updated only in exceptional circumstances. The current reduction factor percentage for each horse can be viewed on the 'info' page on the Site website or by asking the Helpdesk.",
          'Reductions will be made to both win and place markets but applied differently (as described below), and horses will have a different reduction factor for each market.',
          'As soon as the Site becomes aware that a horse is an official non-runner or a highly likely non-runner, following a statement to the press from connections, the following will happen:',
          'All matched bets on that horse will be void and the horse will be removed from the market.',
          "In the win market: if the reduction factor of the non-runner is 2.5% or greater, the traded price of all the matched bets on the remaining horses will be reduced by an amount equal to the non-runner's final reduction factor and all the unmatched offers to lay will be cancelled. If the non-runner's reduction factor is less than 2.5%, reductions will not be applied and unmatched bets will not be cancelled.",
          "In the place market the reduction factor of all non-runners will be applied (even if less than 2.5%) and the potential winnings in relation to matched bets on the remaining horses will be reduced by an amount equal to the non-runner's final reduction factor. Only if the non-runner's reduction factor is 4.0% or greater will all the unmatched offers to lay be cancelled.",
          'All the reduction factors on the remaining horses will be adjusted to reflect their improved chance of winning.',
          'Reduction factors are not applied to bets which are struck in-play. However, if a market is turned in-play prematurely by error (or, for example, there is a false start), all bets matched during this time will be subject to any later reduction factor, provided the market is turned out of play before the race commences. In the event of a late withdrawal, the Site reserves the right to remove the runner after completion of the race. In this case only those bets matched prior to the off will be affected by a reduction factor.',
          "In the event of a non-runner being removed from a race in error or following incorrect information regarding a runner's participation, the Site will reinstate both the runner and all previously matched bets associated with that runner. All bets made between the time of withdrawal and reinstatement will be void in both the place market and the win market. The reduction factor applied to matched bets at the time of withdrawal will be reversed and the original prices will become valid.",
          "Any non-runners will be removed from the relevant markets in the order in which they are brought to the Site's attention. If the Site becomes aware of more than one non-runner at the same time, it will remove the non-runners from the relevant markets in racecard order.",
          "If a runner is not included in a market because of an error or because of incorrect information regarding a runner's participation, the Site reserves the right to introduce the missing runner into the market at any time prior to settlement (even after the race has been run), provided that the Site has determined that the missing runner is not a material runner (i.e. a selection with a reduction factor of approx. 2.5% or less in the win market). In such circumstances, all pre-play unmatched and matched bets will stand, however if the runner is not introduced before the start of the race, all in-play bets will be void. However, if the missing runner is deemed to be a material runner, then the malformed market will be void and a new market will be loaded where possible.",
        ],
      },
      {
        type: 'heading',
        text: 'How the Reductions are applied for Exchange markets',
      },
      {
        type: 'list',
        items: [
          'In the win market, reductions will be made on the traded price.',
          "For example: if the non-runner's final reduction factor is 25% the traded price on all previously matched bets on other horses will be reduced by 25% - traded price of 8.0 would become 6.0 etc. And these might be further reduced if another horse is subsequently declared a non-runner.",
          "For example: if the non-runner's final reduction factor is 25% the traded price on all previously matched bets on other horses will be reduced by 25% - - traded price of 8.0 would become 6.0. If the each Way terms were 1/5th odds for 3 places, the corresponding price for the Place portion of the bet would reduce from 2.4 to 2.0.",
          'In the place market, reductions will be made to the potential winnings on the bet only, and not the traded price.',
          "For example: if the non-runner's final reduction factor is 25% the potential winnings on all previously matched bets on the other horses will be reduced by 25% - a traded price of 8.0 would become 6.25. For example a £10 bet on a horse to be placed at a traded price of 8.0 would provide winnings of £70. If there is a non-runner with a reduction factor of 25% in the race, that factor will be applied to the £70 of potential winnings leaving potential winnings of £52.50. Therefore the revised traded price will be 6.25.",
          'The traded price may be further reduced if any other horse(s) is subsequently declared a non-runner, however odds cannot be reduced below 1.01.',
          'Reserves: A reserve runner may appear in the relevant markets but will have a non-applicable reduction factor until the Site has received confirmation that it is a confirmed runner, in which case an applicable reduction factor may apply to it.',
          'For the avoidance of doubt, any reduction factor applicable to a non-runner replaced by a reserve, will be applied to all bets struck on the relevant markets, prior to the removal from those markets of such non-runner by the Site. Likewise, should a reserve runner become a confirmed runner but subsequently become a non-runner, any reduction factor applicable to such non-runner will be applied to all bets struck on the relevant markets, prior to the removal from those markets of such non-runner by the Site.',
        ],
      },
      {
        type: 'heading',
        text: 'Additional rules',
      },
      {
        type: 'list',
        items: [
          'Card numbers are posted as a guide only: bets are placed on a named horse.',
          'Horses will not be coupled.',
          'Where any horse(s) runs for purse money only it is deemed a non-runner for betting purposes. Should this result in the number of possible winners stated in the relevant Market Information being equal to or greater than the number of runners in the relevant Site market, all bets in the market will be void.',
        ],
      },
    ],
  },
  {
    name: 'New added rules in BIG BASH LEAGUE 2020',
    blocks: [
      {
        type: 'heading',
        text: 'THE POWER SURGE',
      },
      {
        type: 'paragraph',
        text: 'The conventional six-over PowerPlay will be split between the first four overs of the innings,and the remaining two-over Power Surge can be taken by the side batting at any time from the 11th over onwards.',
      },
      {
        type: 'heading',
        text: 'FACTOR PLAYER',
      },
      {
        type: 'paragraph',
        text: 'The team will have an option to name either a 12th or 13th player on the team sheet. This X-Factor Player can be substituted in at the 10th over of the first innings,replacing a player who is yet to bat or has not bowled more than a single over.',
      },
      {
        type: 'heading',
        text: 'THE BASH BOOST',
      },
      {
        type: 'paragraph',
        text: 'The Bash Boost means that there will be a bonus point that will be awarded midway in the second innings. Therefore, there will be four points on offer in each match - three for the win, and an additional point to the chasing team provided they are above the equivalent 10- over score of the opposition.If they are trailing, the fielding team will win the point.',
      },
      {
        type: 'heading',
        text: 'TOTAL MATCH WIDES ADV',
      },
      {
        type: 'paragraph',
        text: 'This market will consider only the wides thrown by the bowler. It will not consider the extra runs on wide ball.',
      },
    ],
  },
  {
    name: 'Site disclaimer',
    blocks: [
      {
        type: 'paragraph',
        text: 'Although every effort is made to ensure data displayed on our site is accurate, this data is for information purposes and should be used as a guide only. In the event of any particular information being incorrect, we assume no liability for it.',
      },
    ],
  },
  {
    name: 'Company disclaimer',
    blocks: [
      {
        type: 'list',
        items: [
          'Company reserves the right to suspend/void any id/bets if the same is found to be illegitimate. For example Incase of VPN/robot-use/multiple entry from same IP and others.',
          'Note: only winning bets will be voided.',
        ],
      },
    ],
  },
  {
    name: 'T10/T20/ODI Rules',
    blocks: [
      {
        type: 'heading',
        text: 'Match Odds',
      },
      {
        type: 'paragraph',
        text: 'Who will be the official winner of this Match?',
      },
      {
        type: 'paragraph',
        text: 'If the Match ends in a tie at the completion of both innings, all Match Odds bets will be void',
      },
      {
        type: 'paragraph',
        text: 'This includes competitions which determine the outcome of a Match in the following scenarios',
      },
      {
        type: 'heading',
        text: 'Super Over',
      },
      {
        type: 'heading',
        text: 'Bowl Off',
      },
      {
        type: 'paragraph',
        text: 'Duckworth Lewis/Revised Total has determined the Match to be a tie',
      },
      {
        type: 'heading',
        text: 'Any other tiebreaker',
      },
      {
        type: 'paragraph',
        text: 'Where a Match is abandoned for any reason, including due to weather issues, all Match Odds bets will be considered Void',
      },
      {
        type: 'paragraph',
        text: 'The Score Centre is for guidance only. We do not accept any responsibility for any bets placed in error based on incorrect data in the Score Centre',
      },
      {
        type: 'heading',
        text: 'No commission is charged on this Market',
      },
      {
        type: 'paragraph',
        text: 'We reserve the right to cancel for any reason, including but not limited to, system errors, prices displayed based on incorrect scoring and late reviews',
      },
      {
        type: 'heading',
        text: 'Super Over',
      },
      {
        type: 'paragraph',
        text: 'Who will win the Super Over?',
      },
      {
        type: 'paragraph',
        text: 'If both teams have the same score after they have batted their over, the market will continue until the Match is over. Bets will only be void if the Match results in an official Tie',
      },
    ],
  },
  {
    name: 'Bookmaker Fancy',
    blocks: [
      {
        type: 'paragraph',
        text: 'If a named player does not make the line-up, all bets will be void',
      },
    ],
  },
];
