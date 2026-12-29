# UniFlow

A bilingual semester planner for students who use a 20-point grading scale. Track deadlines, plan weekly classes and see how course credits affect your average. No account or installation needed.

برنامه‌ریز دانشجویی برای مدیریت تکالیف، امتحان‌ها، برنامه هفتگی و محاسبه معدل از ۲۰. برای شروع، فایل `site/index.html` را در مرورگر باز کنید و «فارسی» را انتخاب کنید. تاریخ‌ها میلادی هستند.

![English demo showing two open assignments and the next exam](en.png)

## Try it

Open [site/index.html](site/index.html) locally after downloading and extracting the project. Choose **Try demo** to explore a sample semester. Exit the demo to return to your own data.

For a stable local address run `python -m http.server 8000 --bind 127.0.0.1 --directory site` and open http://127.0.0.1:8000.

- **Assignments** sorts tasks by due date. Tick a task to remove it from the open count.
- **Exams** counts calendar days until the next exam using the local date.
- **Timetable** lists recurring classes starting on Saturday. Classes must end on the same day.
- **Grades** weights each grade by credits. A 3-credit 19 and 2-credit 17 give (57 + 34) / 5 = 18.20.

Dates use the Gregorian calendar in both languages. The grade calculator does not apply university-specific rounding, retake or exclusion rules.

<img src="fa.png" alt="Persian right-to-left layout on a narrow screen" width="320">

## Privacy

The app uses localStorage without analytics or a backend. Data stays in the same browser profile and origin. File URL storage varies by browser. Clearing site data, moving the local file or switching to the published version can leave your entries unavailable. Keep a separate copy of important deadlines. Avoid shared devices.

## Development

Plain HTML, CSS and JavaScript. Run `node --test test.js` with Node 20 or newer. Run `node browser-check.js` to generate a disposable browser test at `site/check.html`. Open it in a fresh browser profile. A PASS title indicates success. Append `#fa` for Persian. The Pages workflow runs both checks before deployment.

See [contributing](CONTRIBUTING.md) and [release notes](CHANGELOG.md). MIT licensed.
