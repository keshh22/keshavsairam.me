---
title: "CNC Tool Wear Analysis"
year: 2024
domain: "ds"
order: 6
summary: "Time-series EDA on CNC sensor data to separate worn from unworn tools. Grew out of the Wimera internship."
pipeline: ["4 motor sensors", "100 ms sampling", "Cleaning", "EDA", "Wear signals"]
stack: ["pandas", "Time series", "EDA", "Python"]
repo: "https://github.com/keshh22/CNCToolWear"
metrics:
  - { value: "18", label: "experiments" }
  - { value: "100 ms", label: "sampling" }
---
This grew out of my internship at **Wimera Systems**, where I worked on a tool-wear and breakdown forecasting proof of concept for Hyundai Motors’ manufacturing team.

Exploratory data analysis of 18 CNC machining experiments. Each one is a time series sampled every 100 ms from the four motors (X, Y and Z axes and the spindle), recorded under different tool conditions, feed rates and clamping pressures. The goal is to understand which signals separate worn from unworn tools, and which runs pass visual inspection.
