---
title: "Football Tactical Analysis"
year: 2024
domain: "cv"
order: 7
summary: "Detects and tracks every player in broadcast footage and projects them onto a 2D tactical map."
pipeline: ["Broadcast video", "Detection", "Tracking", "Homography", "2D map"]
stack: ["Object detection", "Tracking", "Homography", "OpenCV", "Streamlit"]
repo: "https://github.com/keshh22/FootyTacticalAnalysis"
---
## The idea

TV broadcasts follow the ball, but tactics are about everyone else: shape, spacing, who is pressing and where the gaps are. This project rebuilds the whole pitch from a single camera.

## How it works

- **Detect.** Every frame is run through an object detector that finds players, referees and the ball, each with a confidence score.
- **Track.** Detections are linked across frames, so each player keeps an identity, and the ball's recent path is kept as a trail.
- **Project.** Pitch keypoints are used to estimate a homography from the camera view to a flat 105 × 68 pitch, and every detection is mapped onto a 2D tactical board shown beside the video.

The interface is a Streamlit app. You pick a demo clip or upload your own, tune the detection and tracking settings, and watch the map update as the video plays.

## Why I built it

I watch and play a lot of football, and this was a way to combine that with computer vision.
