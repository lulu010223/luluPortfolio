"use client";

import { useState } from "react";
import styles from "./AboutOrbit.module.css";

const areas = [
  {
    id: "data",
    label: "Data",
    number: "01",
    heading: "데이터를 이해하고 활용하기",
    description:
      "데이터 수집과 전처리, 탐색과 시각화를 통해 데이터를 구조화하고 분석 결과를 사용자에게 유용한 정보와 기능으로 연결하는 방법을 배웠습니다.",
  },
  {
    id: "web",
    label: "Web",
    number: "02",
    heading: "사용자 경험을 화면으로 구현하기",
    description:
      "컴포넌트 설계와 화면 구현을 통해 사용자 흐름을 구성하고, 재사용과 유지보수를 고려해 웹 애플리케이션을 만드는 방법을 배웠습니다.",
  },
  {
    id: "cloud",
    label: "Cloud",
    number: "03",
    heading: "구현을 넘어 배포와 운영까지",
    description:
      "인프라 구성과 배포 과정을 경험하며 서비스 분리, 배포 자동화, 확장성의 중요성과 서비스 요구사항을 인프라 설계로 연결하는 방법을 배웠습니다.",
  },
];

export function AboutOrbit() {
  const [selected, setSelected] = useState("data");

  return (
    <div className={styles.root}>
      <div className={styles.experience}>
        <div
          className={styles.orbit}
          role="group"
          aria-label="데이터, 웹, 클라우드 분야의 배움"
        >
          <div className={styles.track} aria-hidden="true" />
          <div
            className={`${styles.track} ${styles.second}`}
            aria-hidden="true"
          />
          <div className={styles.core}>
            <span>BUSINESS PERSPECTIVE</span>
            <strong>
              비즈니스 관점에서
              <br />
              출발해 구현과 배포까지
            </strong>
          </div>
          {areas.map((area) => (
            <button
              key={area.id}
              type="button"
              className={`${styles.node} ${styles[area.id]}`}
              aria-pressed={selected === area.id}
              aria-controls={`about-${area.id}`}
              onClick={() => setSelected(area.id)}
            >
              <span>{area.number}</span>
              {area.label}
            </button>
          ))}
        </div>
        <div className={styles.lessons}>
          {areas.map((area) => (
            <article
              key={area.id}
              id={`about-${area.id}`}
              className={`${styles.lesson} ${selected === area.id ? styles.active : ""}`}
            >
              <span className={styles.label}>
                {area.number} / {area.label}
              </span>
              <h3>{area.heading}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </div>
      <div className={styles.closing}>
        <span>CONNECTING EXPERIENCE</span>
        <p>
          데이터 분석부터 웹 개발, 클라우드 구축까지의 경험을 서비스 구현과
          운영을 이해하는 하나의 흐름으로 연결하고 있습니다.
        </p>
      </div>
    </div>
  );
}
