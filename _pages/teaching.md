---
layout: page
permalink: /teaching/
---

<p class="lang-en">Courses taught by Prof. Byungchul Kim at SKKU.</p>
<p class="lang-ko">성균관대학교에서 김병철 교수가 담당하는 강의입니다.</p>

<div class="lang-en" markdown="1">

### 1. Introduction to Robotics

</div>
<div class="lang-ko" markdown="1">

### 1. 로봇공학개론 (Introduction to Robotics)

</div>
<div class="project-card">
  <div class="project-text">
  <div class="lang-en">
    <p>This course covers the fundamentals of robot manipulators:</p>
    <ul>
      <li><strong>Forward and inverse kinematics</strong> using the <strong>product of exponentials (PoE)</strong> formula</li>
      <li>How to <strong>design a robot</strong></li>
      <li>How to <strong>run robot simulations</strong></li>
    </ul>
    <p><strong>Final project: RB5 pipetting.</strong> In teams of two, students program a
    Rainbow Robotics RB5 cobot in a <strong>MuJoCo</strong> simulation to do a pipetting task.
    The project has three parts, each building on the one before:</p>
    <ul>
      <li><strong>Forward kinematics</strong>: derived by hand in NumPy and checked against MuJoCo</li>
      <li><strong>Inverse kinematics</strong>: the Jacobian and an IK solver that move the robot through the task</li>
      <li><strong>Pipetting hand</strong>: a hand design that grasps the pipette, presses its bulb, and returns it
      reliably despite errors in the pipette holder's position, evaluated in simulation and designed in 3D CAD</li>
    </ul>
    <p>The reference video below shows what each part looks like when it works.</p>
  </div>
  <div class="lang-ko">
    <p>로봇 매니퓰레이터의 기초를 다룹니다:</p>
    <ul>
      <li><strong>지수 곱(Product of Exponentials, PoE)</strong> 공식을 이용한 <strong>정기구학과 역기구학</strong></li>
      <li><strong>로봇 설계</strong> 방법</li>
      <li><strong>로봇 시뮬레이션</strong> 방법</li>
    </ul>
    <p><strong>기말 프로젝트: RB5 피펫팅.</strong> 2인 1조로 <strong>MuJoCo</strong> 시뮬레이션에서
    Rainbow Robotics RB5 협동로봇이 피펫팅 작업을 하도록 프로그래밍합니다.
    프로젝트는 앞 단계를 바탕으로 이어지는 세 부분으로 구성됩니다:</p>
    <ul>
      <li><strong>정기구학</strong>: NumPy로 직접 유도하고 MuJoCo 결과와 비교</li>
      <li><strong>역기구학</strong>: 자코비안과 IK 솔버를 구현해 로봇이 작업을 수행하도록 구동</li>
      <li><strong>피펫팅 손</strong>: 피펫 거치대 위치에 오차가 있어도 피펫을 잡고, 벌브를 누르고, 다시 안정적으로
      돌려놓는 손을 설계하고, 시뮬레이션으로 평가하며 3D CAD로 설계</li>
    </ul>
    <p>아래 참고 영상에서 각 단계가 제대로 동작할 때의 모습을 볼 수 있습니다.</p>
  </div>
    <div class="video-embed">
      <iframe src="https://www.youtube.com/embed/VN9uyTWR938"
              title="Reference output for the Introduction to Robotics Final Project: a RB5 cobot doing a pipetting task"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
    <a href="https://github.com/bear-research-lab/Class_IR" class="btn" target="_blank" rel="noopener"><span class="lang-en">Final Project (GitHub)</span><span class="lang-ko">기말 프로젝트 (GitHub)</span></a>
    <a href="https://www.youtube.com/watch?v=VN9uyTWR938" class="btn" target="_blank" rel="noopener"><span class="lang-en">Reference Video (YouTube)</span><span class="lang-ko">참고 영상 (YouTube)</span></a>
  </div>
</div>

<div class="lang-en" markdown="1">

### 2. Robot System and Application

</div>
<div class="lang-ko" markdown="1">

### 2. 로봇시스템 및 응용 (Robot System and Application)

</div>
<div class="project-card">
  <div class="project-text lang-en">
    <p>This course covers how to build and control real robot hardware:</p>
    <ul>
      <li><a href="https://www.youtube.com/playlist?list=PLRPVUUEpZCYk" target="_blank" rel="noopener">Designing PCBs</a> (KiCad lecture videos on YouTube)</li>
      <li><a href="https://www.youtube.com/playlist?list=PLQJlFaGn2Rsw" target="_blank" rel="noopener">Motor basics</a> (CAN, CANopen, PWM, Transmission)</li>
    </ul>
    <p>In parallel, we explore the enabling technologies and fields of robotics by reviewing the <em>Springer Handbook of Robotics</em>. Our chapter reviews are collected on the Notion page below.</p>
    <a href="https://thankful-argument-4e8.notion.site/Robotics-Handbook-Study-fe695bc491ec830fa9ec016c120cd4f5" class="btn" target="_blank" rel="noopener">Robotics Handbook Study (Notion)</a>
  </div>
  <div class="project-text lang-ko">
    <p>실제 로봇 하드웨어를 만들고 제어하는 방법을 다룹니다:</p>
    <ul>
      <li><a href="https://www.youtube.com/playlist?list=PLRPVUUEpZCYk" target="_blank" rel="noopener">PCB 설계</a> (YouTube KiCad 강의 영상)</li>
      <li><a href="https://www.youtube.com/playlist?list=PLQJlFaGn2Rsw" target="_blank" rel="noopener">모터 기초</a> (CAN, CANopen, PWM, 동력전달)</li>
    </ul>
    <p>이와 함께 <em>Springer Handbook of Robotics</em>를 읽으며 로봇공학의 기반 기술과 여러 분야를 살펴봅니다. 챕터별 리뷰는 아래 Notion 페이지에 정리되어 있습니다.</p>
    <a href="https://thankful-argument-4e8.notion.site/Robotics-Handbook-Study-fe695bc491ec830fa9ec016c120cd4f5" class="btn" target="_blank" rel="noopener">로보틱스 핸드북 스터디 (Notion)</a>
  </div>
</div>

<div class="lang-en" markdown="1">

### 3. AI for Robot Control

</div>
<div class="lang-ko" markdown="1">

### 3. 로봇 제어를 위한 AI (AI for Robot Control)

</div>
<div class="project-card">
  <div class="project-text lang-en">
    <p>This course covers how robots learn to act:</p>
    <ul>
      <li><strong>Imitation learning</strong></li>
      <li><strong>Reinforcement learning</strong>, including <strong>PPO</strong> and <strong>TRPO</strong></li>
      <li><strong>Robot foundation models</strong>, such as <strong>Vision-Language-Action (VLA)</strong> models</li>
    </ul>
  </div>
  <div class="project-text lang-ko">
    <p>로봇이 행동을 학습하는 방법을 다룹니다:</p>
    <ul>
      <li><strong>모방 학습</strong></li>
      <li><strong>PPO</strong>, <strong>TRPO</strong>를 포함한 <strong>강화 학습</strong></li>
      <li><strong>VLA(Vision-Language-Action)</strong> 모델 등 <strong>로봇 파운데이션 모델</strong></li>
    </ul>
  </div>
</div>
