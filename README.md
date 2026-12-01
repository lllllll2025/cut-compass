# Cut Compass · 剪辑工具指南

[Open the finder / 打开选型工具](https://lllllll2025.github.io/cut-compass/)

挑选你的工作类型（Vlog、口播、长片切短、无损粗剪、批量渲染、时间线交换），展开评分权重，查看每个候选项目的能力、限制、许可及上游仓库。Directory 可检索首批 13 个项目。

## Reading the results

The task prefilter separates end-user editors from components. The five ratings in projects.json follow this order: timeline control, audio finishing, automatic cuts, stream-copy trimming, scripting. Each is 0 (outside scope or unverified), 1 (partial or needs setup), or 2 (core capability). Presets and weights are in app.js. Zero total weight hides the score. Stars never enter the formula. Directory is alphabetical. The catalog includes tools with custom licenses; check upstream terms for your use.

Scores are editorial judgments based on public project documentation. No shared footage benchmark has been conducted. Equal displayed scores are ties. Coverage is curated and incomplete.

## Try locally

Run `python3 -m http.server 8000` in the repository and open http://localhost:8000. No build, API keys, accounts or uploads.

## Add a tool or correct a score

Open an issue or a pull request with the upstream URL, the editing job it serves, the proposed dimension values, and documentation for the claim. For a correction, describe one realistic workflow where the existing rating gives the wrong impression. Keep metadata and its snapshot date in sync when refreshing the catalog.

The MIT license covers this directory's code and editorial data. Listed projects retain their own licenses.
