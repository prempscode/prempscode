import { useEffect, useState } from "react";
import "../Pages/pages.css";

const CONTRIBUTIONS_API =
  "https://github-contributions-api.jogruber.de/v4/prempscode";
const GITHUB_PROFILE = "https://github.com/prempscode";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

const buildWeeks = (contributions) => {
  const firstDay = new Date(`${contributions[0].date}T00:00:00Z`).getUTCDay();
  const weeks = [];
  let week = Array(7).fill(null);

  contributions.forEach((contribution, index) => {
    const weekday = (firstDay + index) % 7;

    if (index > 0 && weekday === 0) {
      weeks.push(week);
      week = Array(7).fill(null);
    }

    week[weekday] = contribution;
  });

  weeks.push(week);
  return weeks;
};

const GithubActivity = () => {
  const [selectedYear, setSelectedYear] = useState(
    String(new Date().getFullYear()),
  );
  const [contributionData, setContributionData] = useState({
    status: "loading",
    contributions: [],
    years: [],
    totals: {},
    error: "",
  });

  useEffect(() => {
    const controller = new AbortController();

    const loadContributions = async () => {
      try {
        const response = await fetch(CONTRIBUTIONS_API, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Contribution service returned ${response.status}.`);
        }

        const data = await response.json();

        if (
          !Array.isArray(data.contributions) ||
          !data.contributions.length ||
          !data.total ||
          typeof data.total !== "object"
        ) {
          throw new Error("Contribution data is missing or invalid.");
        }

        const contributions = data.contributions
          .map(({ date, count, level }) => {
            if (
              typeof date !== "string" ||
              !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
              !Number.isInteger(count) ||
              count < 0 ||
              !Number.isInteger(level) ||
              level < 0 ||
              level > 4
            ) {
              throw new Error("Contribution service returned invalid data.");
            }

            return { date, count, level };
          })
          .sort((a, b) => a.date.localeCompare(b.date));

        const yearsWithData = new Set(
          contributions.map((contribution) => contribution.date.slice(0, 4)),
        );
        const years = Object.keys(data.total)
          .filter(
            (year) =>
              /^\d{4}$/.test(year) &&
              Number.isInteger(data.total[year]) &&
              data.total[year] >= 0 &&
              yearsWithData.has(year),
          )
          .sort((a, b) => Number(b) - Number(a));

        if (!years.length) {
          throw new Error("Contribution service returned no available years.");
        }

        setSelectedYear((currentYear) =>
          years.includes(currentYear) ? currentYear : years[0],
        );
        setContributionData({
          status: "success",
          contributions,
          years,
          totals: data.total,
          error: "",
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          setContributionData({
            status: "error",
            contributions: [],
            years: [],
            totals: {},
            error: error.message,
          });
        }
      }
    };

    loadContributions();
    return () => controller.abort();
  }, []);

  const availableYear =
    contributionData.years.includes(selectedYear)
      ? selectedYear
      : contributionData.years[0];
  const today = new Date();
  const currentYear = String(today.getFullYear());
  const todayDate = [
    currentYear,
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
  const selectedContributions =
    contributionData.status === "success" && availableYear
      ? contributionData.contributions.filter((contribution) =>
          contribution.date.startsWith(availableYear) &&
          (availableYear !== currentYear || contribution.date <= todayDate),
        )
      : [];
  const weeks =
    selectedContributions.length > 0 ? buildWeeks(selectedContributions) : [];

  return (
    <section className="github-activity" aria-labelledby="github-activity-title">
      <div className="github-activity-header">
        <div>
          <h2 className="github-activity-title" id="github-activity-title">
            GitHub activity
          </h2>
          {contributionData.status === "success" && (
            <p className="github-activity-total">
              {contributionData.totals[availableYear].toLocaleString()}{" "}
              contributions in {availableYear}
            </p>
          )}
        </div>
        <div className="github-activity-actions">
          {contributionData.status === "success" && (
            <select
              className="github-year-select"
              aria-label="Select contribution year"
              value={availableYear}
              onChange={(event) => setSelectedYear(event.target.value)}
            >
              {contributionData.years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {contributionData.status === "loading" && (
        <p className="github-activity-message" role="status">
          Loading GitHub activity…
        </p>
      )}

      {contributionData.status === "error" && (
        <p className="github-activity-message github-activity-error" role="status">
          Could not load GitHub activity: {contributionData.error}
        </p>
      )}

      {contributionData.status === "success" && (
        <>
          <a
            className="github-calendar-scroll"
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open prempscode's GitHub profile. Contribution graph for ${availableYear}.`}
          >
            <div className="github-calendar-inner">
              <div className="github-month-row" aria-hidden="true">
                <span className="github-calendar-spacer" />
                <div className="github-month-labels">
                  {weeks.map((week, index) => {
                    const firstOfMonth = week.find(
                      (day) => day && day.date.slice(-2) === "01",
                    );

                    return (
                      <span className="github-month-label" key={index}>
                        {firstOfMonth
                          ? new Intl.DateTimeFormat("en", {
                              month: "short",
                              timeZone: "UTC",
                            }).format(new Date(`${firstOfMonth.date}T00:00:00Z`))
                          : ""}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div className="github-calendar-body">
                <div className="github-weekday-labels" aria-hidden="true">
                  <span />
                  <span>Mon</span>
                  <span />
                  <span>Wed</span>
                  <span />
                  <span>Fri</span>
                  <span />
                </div>
                <div className="github-contribution-weeks">
                  {weeks.map((week, weekIndex) => (
                    <div className="github-contribution-week" key={weekIndex}>
                      {week.map((contribution, dayIndex) =>
                        contribution ? (
                          <span
                            className="github-contribution-cell"
                            data-level={contribution.level}
                            key={contribution.date}
                            title={`${contribution.count} contributions on ${formatDate(contribution.date)}`}
                            aria-label={`${contribution.count} contributions on ${formatDate(contribution.date)}`}
                            role="img"
                          />
                        ) : (
                          <span
                            className="github-contribution-cell github-empty-cell"
                            key={`empty-${weekIndex}-${dayIndex}`}
                            aria-hidden="true"
                          />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </a>
          <div className="github-activity-footer">
            <span>Data updates about once an hour</span>
            <div className="github-legend" aria-label="Contribution levels">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  className="github-contribution-cell"
                  data-level={level}
                  key={level}
                  aria-hidden="true"
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default GithubActivity;
