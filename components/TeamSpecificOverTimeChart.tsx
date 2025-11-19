'use client';

import * as d3 from 'd3';
import { useEffect, useRef } from 'react';
import teamColors from '@/colors/teamColors';
import jsonStats from '@/stats/byYearStats.json';
import useMobileSize from '@/hooks/useMobileSize';

interface StatOption {
  label: string;
  stat: string;
}

interface TeamStat {
  currentTeamName: string;
  conferencePlace?: string | number;
  playoffFinish?: boolean | number;
  year?: Date;
  [key: string]: unknown;
}

const optionStats: StatOption[] = [
  { label: 'Pass yards', stat: 'pass_yds' },
  { label: 'Pass completions', stat: 'pass_cmp' },
  { label: 'Interceptions', stat: 'pass_int' },
  { label: 'Pass attempts', stat: 'pass_att' },
  { label: 'Pass TDs', stat: 'pass_td' },
  { label: 'Rush yards', stat: 'rush_yds' },
  { label: 'Rush yards per attempt', stat: 'rush_yds_per_att' },
  { label: 'Rush TDs', stat: 'rush_td' },
  { label: 'First downs', stat: 'first_down' },
  { label: 'Fumbles lost', stat: 'fumbles_lost' },
  { label: 'Penalties', stat: 'penalties' },
  { label: 'Points', stat: 'points' },
  { label: 'Total yards', stat: 'total_yards' },
  { label: 'Offensive plays', stat: 'plays_offense' },
  { label: 'Yards per play', stat: 'yds_per_play_offense' },
  { label: 'Turnovers', stat: 'turnovers' },
  { label: 'Net yards per attempt', stat: 'pass_net_yds_per_att' },
  { label: 'Passing first downs', stat: 'pass_fd' },
  { label: 'Rushing attempts', stat: 'rush_att' },
  { label: 'Rushing first downs', stat: 'rush_fd' },
  { label: 'Penalty yards', stat: 'penalties_yds' },
  { label: 'Penalty first downs', stat: 'pen_fd' },
  { label: 'Percent of drives ending in a TD', stat: 'score_pct' },
  { label: 'Percent of drives ending in a turnover', stat: 'turnover_pct' },
];

const statsByYear = jsonStats as Record<string, TeamStat[]>;
const teams = Object.keys(teamColors);
const statsByTeam = teams.reduce<Record<string, TeamStat[]>>((obj, name) => {
  const teamStatsByYear = Object.entries(statsByYear).reduce<TeamStat[]>((teamArr, [year, arr]) => {
    if (parseInt(year) < 2010) {
      return teamArr;
    }
    const teamStat = arr.find((a) => a.currentTeamName === name);
    if (teamStat) {
      return [
        ...teamArr,
        { ...teamStat, year: new Date(parseInt(year), 0) },
      ];
    }
    return teamArr;
  }, []);
  return { ...obj, [name]: teamStatsByYear };
}, {});

const allMetricsAcrossAllYears = Object.values(statsByYear).reduce<TeamStat[]>((arr, t) => [...arr, ...t], []);

const years = Object.keys(statsByYear).filter((y) => parseInt(y) >= 2010);

const svgWidthBig = 900;
const svgHeightBig = 600;

const svgWidthSm = 420;
const svgHeightSm = 600;

const TeamOverTimeChart = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const isMobile = useMobileSize();
  const svgWidth = isMobile ? svgWidthSm : svgWidthBig;
  const svgHeight = isMobile ? svgHeightSm : svgHeightBig;

  useEffect(() => {
    if (!svgRef.current) return;

    const margin = { bottom: 20, left: 50, right: 10, top: 20 };
    const width = svgWidth - margin.left - margin.right;
    const height = svgHeight - margin.top - margin.bottom;
    const g = d3
      .select(svgRef.current)
      .append('g')
      .attr('transform', `translate(${margin.left}, ${margin.top})`);

    const xScale = d3
      .scaleTime()
      .domain([new Date(Math.min(...years.map(y => parseInt(y))), 0), new Date(Math.max(...years.map(y => parseInt(y))), 0)])
      .range([0, width]);
    const yScale = d3.scaleLinear().range([height, 0]);

    const xAxis = d3.axisBottom(xScale).tickSizeOuter(0);
    const yAxis = d3.axisLeft(yScale).tickSizeOuter(0);
    const xAxisDraw = g
      .append('g')
      .attr('class', 'x axis')
      .attr('transform', `translate(0, ${height})`);
    const gradient = g
      .append('defs')
      .append('linearGradient')
      .attr('id', 'teamGradient')
      .attr('x1', '0%')
      .attr('x2', '0%')
      .attr('y1', '0%')
      .attr('y2', '100%');

    const yAxisDraw = g.append('g').attr('class', 'y axis');
    const areaGen = d3
      .area<TeamStat>()
      .x((d) => xScale(d.year || new Date()))
      .y0(height)
      .curve(d3.curveCatmullRom.alpha(0.5));
    const lineGen = d3
      .line<TeamStat>()
      .x((d) => xScale(d.year || new Date()))
      .curve(d3.curveCatmullRom.alpha(0.5));

    let metric = 'pass_yds';
    let team = teams[0];
    const updateChart = () => {
      const stats = statsByTeam[team] || [];
      const values = allMetricsAcrossAllYears.map((d) => d[metric] as number);
      const [min, max] = d3.extent(values);

      if (min !== undefined && max !== undefined) {
        yScale.domain([min * 0.7, max * 1.15]);
      }
      const teamColor = teamColors[team];
      if (teamColor) {
        gradient
          .selectAll('stop')
          .data([teamColor[0], teamColor[1]])
          .join('stop')
          .style('stop-color', (d) => d)
          .attr('offset', (d, i) => `${100 * (i / (2 - 1))}%`);
      }

      g.selectAll<SVGPathElement, TeamStat[]>('.area')
        .data([stats], (d) => d[0]?.year?.getTime().toString() || '')
        .join(
          (enter) => {
            return enter
              .append('path')
              .style('opacity', 0.8)
              .attr('class', 'area')
              .style('fill', `url(#teamGradient)`)
              .attr(
                'd',
                areaGen.y1((d) => yScale(d[metric] as number)),
              );
          },
          (update) =>
            update
              .transition()
              .duration(500)
              .style('fill', `url(#teamGradient)`)
              .attr(
                'd',
                areaGen.y1((d) => yScale(d[metric] as number)),
              ),
          (exit) => exit.remove(),
        );
      g.selectAll<SVGPathElement, TeamStat[]>('.topLine')
        .data([stats], (d) => d[0]?.year?.getTime().toString() || '')
        .join(
          (enter) => {
            return enter
              .append('path')
              .attr('class', 'topLine')
              .style('stroke', teamColor?.[0] || '#000')
              .style('stroke-width', 5)
              .style('fill', 'none')
              .attr(
                'd',
                lineGen.y((d) => yScale(d[metric] as number)),
              );
          },
          (update) =>
            update
              .transition()
              .duration(500)
              .style('stroke', teamColor?.[0] || '#000')
              .attr(
                'd',
                lineGen.y((d) => yScale(d[metric] as number)),
              ),
          (exit) => exit.remove(),
        );
      g.selectAll<SVGCircleElement, TeamStat>('.circle')
        .data(stats, (d) => d.year?.getTime().toString() || '')
        .join(
          (enter) => {
            return enter
              .append('circle')
              .attr('class', 'circle')
              .attr('cx', (d) => xScale(d.year || new Date()))
              .attr('cy', (d) => yScale(d[metric] as number))
              .attr('r', 5)
              .style('stroke-width', 2)
              .style('stroke', teamColor?.[0] || '#000')
              .style('fill', teamColor?.[1] || '#fff');
          },
          (update) =>
            update
              .transition()
              .duration(500)
              .attr('cx', (d) => xScale(d.year || new Date()))
              .attr('cy', (d) => yScale(d[metric] as number))
              .style('stroke', teamColor?.[0] || '#000')
              .style('fill', teamColor?.[1] || '#fff'),
          (exit) => exit.remove(),
        );

      g.selectAll<SVGTextElement, TeamStat>('.playoffText')
        .data(stats, (d) => d.year?.getTime().toString() || '')
        .join(
          (enter) => {
            return enter
              .append('text')
              .attr('class', 'playoffText')
              .attr('x', (d) => xScale(d.year || new Date()))
              .attr('y', (d) => yScale(d[metric] as number) - 15)
              .style('text-anchor', 'middle')
              .html((d) => (d.playoffFinish ? `${String(d.conferencePlace || '')}*` : String(d.conferencePlace || '')));
          },
          (update) =>
            update
              .html((d) => (d.playoffFinish ? `${String(d.conferencePlace || '')}*` : String(d.conferencePlace || '')))
              .transition()
              .duration(500)
              .attr('y', (d) => yScale(d[metric] as number) - 15),
          (exit) => exit.remove(),
        );

      xAxisDraw.transition().duration(500).call(xAxis.scale(xScale));
      yAxisDraw.transition().duration(500).call(yAxis.scale(yScale));

      const statSelected = optionStats.find((o) => o.stat === metric);
      d3.select('#byTeamChartTitle').html(`
        <h2>${statSelected?.label || metric} over time for ${team}</h2>
      `);
    };
    updateChart();
    d3.select('#statSelectByTeam').on('change', (e) => {
      const target = e.target as HTMLSelectElement;
      metric = target.value;
      updateChart();
    });
    d3.select('#teamSelectByTeam').on('change', (e) => {
      const target = e.target as HTMLSelectElement;
      team = target.value;
      updateChart();
    });
    return () => {
      g.remove();
    };
  }, [svgHeight, svgWidth]);
  return (
    <div>
      <div>
        <div>
          <div id="byTeamChartTitle" />
          <small>
            Conference place finish is indicated by the number. * next to the number indicates they
            made the playoffs that year.
          </small>
        </div>
        <div className="selectControls">
          <label htmlFor="teamSelectByTeam">
            <p>Select a team</p>
            <select name="team" id="teamSelectByTeam">
              {teams.map((team) => (
                <option key={`chart-2-option-${team}`} value={team}>
                  {team}
                </option>
              ))}
            </select>
          </label>
          <label htmlFor="statSelectByTeam">
            <p>Select a stat</p>
            <select name="stat" id="statSelectByTeam">
              {optionStats.map((stat) => (
                <option key={`chart-2-option-stat-${stat.stat}`} value={stat.stat}>
                  {stat.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <svg preserveAspectRatio="xMinYMin meet" viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
          <svg ref={svgRef} />
        </svg>
      </div>
      <style jsx>{`
        select {
          padding: 8px 4px 8px 2px;
          min-width: 100px;
        }
        .selectControls {
          display: flex;
          align-items: center;
          margin: 20px 0;
        }
        .selectControls > label:first-child {
          margin-right: 20px;
        }
        .selectControls p {
          margin-bottom: 5px;
        }
        @media only screen and (max-width: 600px) {
          .selectControls {
            flex-direction: column;
            align-items: flex-start;
          }
          .selectControls > label:first-child {
            margin-right: 0;
            margin-bottom: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default TeamOverTimeChart;

