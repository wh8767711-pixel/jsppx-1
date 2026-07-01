"use client";

import { useState } from "react";
import styles from "./page.module.css";

const cx = (...classes) => classes.filter(Boolean).join(" ");

export default function Home() {
  const [likes, setLikes] = useState({
    support: { count: 128, active: false },
    attend: { count: 74, active: false }
  });
  const [formNote, setFormNote] = useState("");

  const toggleLike = (key) => {
    setLikes((current) => {
      const item = current[key];
      return {
        ...current,
        [key]: {
          active: !item.active,
          count: item.count + (item.active ? -1 : 1)
        }
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name") || "你";
    const city = formData.get("city") || "所在城市";
    const goal = formData.get("goal");

    setFormNote(`${name}，已为你匹配 ${city} 的「${goal}」训练小组。`);
    form.reset();
  };

  return (
    <>
      <header className={styles["site-header"]}>
        <a className={styles.brand} href="#top" aria-label="FitLink 首页">
          <span className={styles["brand-mark"]}>F</span>
          <span>FitLink</span>
        </a>
        <nav className={styles.nav} aria-label="主导航">
          <a href="#feed">动态</a>
          <a href="#nutrition">饮食分享</a>
          <a href="#groups">训练小组</a>
          <a href="#events">线下活动</a>
          <a href="#join">加入社区</a>
        </nav>
        <a className={styles["header-action"]} href="#join">
          开始打卡
        </a>
      </header>

      <main id="top">
        <section className={styles.hero} aria-label="FitLink 健身社区">
          <div className={styles["hero-inner"]}>
            <div className={styles.eyebrow}>Community Training</div>
            <h1>FitLink 健身社区</h1>
            <p className={styles["hero-copy"]}>
              把训练计划、同城搭子、每日打卡和活动约练放在一起。这里没有孤单硬撑，只有更稳定的节奏和一群认真生活的人。
            </p>
            <div className={styles["hero-actions"]}>
              <a className={cx(styles.btn, styles["btn-primary"])} href="#join">
                加入本周挑战
              </a>
              <a className={cx(styles.btn, styles["btn-secondary"])} href="#feed">
                查看社区动态
              </a>
            </div>
            <div className={styles["hero-metrics"]} aria-label="社区数据">
              <div className={styles.metric}>
                <strong>18K+</strong>
                <span>活跃训练者</span>
              </div>
              <div className={styles.metric}>
                <strong>246</strong>
                <span>本周同城约练</span>
              </div>
              <div className={styles.metric}>
                <strong>91%</strong>
                <span>连续打卡完成率</span>
              </div>
            </div>
          </div>
        </section>

        <section id="feed" className={styles.section}>
          <div className={styles["section-head"]}>
            <div>
              <p className={styles["section-kicker"]}>Live Feed</p>
              <h2>今天的社区动态</h2>
            </div>
            <p>从训练复盘到饮食灵感，成员分享的每条动态都能找到一起进步的人。</p>
          </div>

          <div className={styles["feed-grid"]}>
            <div className={styles["post-stack"]}>
              <article className={cx(styles.card, styles.post)}>
                <div className={styles["post-top"]}>
                  <div className={styles.user}>
                    <span className={cx(styles.avatar, styles["avatar-lin"])} aria-hidden="true">
                      <span className={styles["avatar-hair"]} />
                      <span className={styles["avatar-face"]}>
                        <span className={styles["avatar-eye"]} />
                        <span className={styles["avatar-eye"]} />
                        <span className={styles["avatar-smile"]} />
                      </span>
                      <span className={styles["avatar-shirt"]} />
                    </span>
                    <div className={styles["user-text"]}>
                      <strong>林夏</strong>
                      <span>力量训练 · 上海</span>
                    </div>
                  </div>
                  <span className={styles["post-time"]}>12 分钟前</span>
                </div>
                <h3>深蹲从 40kg 稳到 55kg，关键是把休息时间也写进计划。</h3>
                <p>今天把组间休息固定在 120 秒，动作质量比之前稳定很多。下周准备继续保持这个节奏，不急着加重量。</p>
                <div className={styles["tag-row"]}>
                  <span className={styles.tag}>力量训练</span>
                  <span className={styles.tag}>训练复盘</span>
                  <span className={styles.tag}>新手友好</span>
                </div>
                <div className={styles["post-actions"]}>
                  <button
                    className={cx(styles["chip-button"], likes.support.active && styles.active)}
                    type="button"
                    onClick={() => toggleLike("support")}
                  >
                    支持 {likes.support.count}
                  </button>
                  <button className={styles["chip-button"]} type="button">
                    加入讨论
                  </button>
                </div>
              </article>

              <article className={cx(styles.card, styles.post)}>
                <div className={styles["post-top"]}>
                  <div className={styles.user}>
                    <span className={cx(styles.avatar, styles["avatar-chen"])} aria-hidden="true">
                      <span className={styles["avatar-hair"]} />
                      <span className={styles["avatar-face"]}>
                        <span className={styles["avatar-eye"]} />
                        <span className={styles["avatar-eye"]} />
                        <span className={styles["avatar-smile"]} />
                      </span>
                      <span className={styles["avatar-shirt"]} />
                    </span>
                    <div className={styles["user-text"]}>
                      <strong>陈牧</strong>
                      <span>跑步小组 · 广州</span>
                    </div>
                  </div>
                  <span className={styles["post-time"]}>36 分钟前</span>
                </div>
                <h3>周三晚 7 点珠江边轻松跑，配速 6&apos;30&apos;&apos; 到 7&apos;00&apos;&apos;。</h3>
                <p>路线 5 公里，结束后一起拉伸。第一次来的朋友可以提前 10 分钟到，我们会做简单热身。</p>
                <div className={styles["tag-row"]}>
                  <span className={styles.tag}>同城约练</span>
                  <span className={styles.tag}>轻松跑</span>
                  <span className={styles.tag}>5 公里</span>
                </div>
                <div className={styles["post-actions"]}>
                  <button
                    className={cx(styles["chip-button"], likes.attend.active && styles.active)}
                    type="button"
                    onClick={() => toggleLike("attend")}
                  >
                    想去 {likes.attend.count}
                  </button>
                  <button className={styles["chip-button"]} type="button">
                    查看路线
                  </button>
                </div>
              </article>
            </div>

            <aside className={styles["side-stack"]} aria-label="社区侧栏">
              <section className={cx(styles.card, styles["panel-pad"], styles.challenge)}>
                <h3>7 月燃脂挑战</h3>
                <p>本周目标：完成 4 次训练和 2 次拉伸。完成后解锁城市徽章。</p>
                <div className={styles.progress} aria-label="挑战进度">
                  <span />
                </div>
                <div className={styles["progress-label"]}>
                  <span>已完成 72%</span>
                  <span>3 天后结束</span>
                </div>
              </section>

              <section className={cx(styles.card, styles["panel-pad"], styles.leaderboard)}>
                <h3>本周排行榜</h3>
                {[
                  ["1", "周铭", "连续打卡 38 天", "982"],
                  ["2", "宋可", "完成 6 次训练", "914"],
                  ["3", "韩予", "发起 3 场约练", "861"]
                ].map(([rank, name, detail, score]) => (
                  <div className={styles["leader-item"]} key={rank}>
                    <span className={styles.rank}>{rank}</span>
                    <div>
                      <strong>{name}</strong>
                      <div className={styles.meta}>{detail}</div>
                    </div>
                    <span className={styles.score}>{score}</span>
                  </div>
                ))}
              </section>
            </aside>
          </div>
        </section>

        <section id="nutrition" className={cx(styles.section, styles["nutrition-section"])}>
          <div className={styles["section-head"]}>
            <div>
              <p className={styles["section-kicker"]}>Nutrition</p>
              <h2>饮食分享区</h2>
            </div>
            <p>记录训练日的真实餐盘、补给思路和轻量食谱，让健身计划更容易坚持。</p>
          </div>

          <div className={styles["nutrition-grid"]}>
            {[
              ["蛋", "高蛋白工作餐", "鸡胸、糙米、时蔬和番茄蛋花汤，适合力量训练日午餐。", "42g 蛋白质", "368 人收藏"],
              ["补", "训练后 30 分钟补给", "香蕉、无糖酸奶和一小把坚果，快速补能但不过量。", "轻补给", "126 条讨论"],
              ["蔬", "晚间轻食打卡", "虾仁沙拉配南瓜和毛豆，减少负担，同时保留饱腹感。", "低负担晚餐", "89 人跟做"]
            ].map(([icon, title, description, label, meta]) => (
              <article className={cx(styles.card, styles["nutrition-card"])} key={title}>
                <div className={styles["nutrition-visual"]}>
                  <span>{icon}</span>
                </div>
                <div className={styles["nutrition-body"]}>
                  <div className={styles["tag-row"]}>
                    <span className={styles.tag}>{label}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className={styles["nutrition-foot"]}>
                    <span>{meta}</span>
                    <button className={styles["chip-button"]} type="button">
                      查看
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="groups" className={cx(styles.section, styles["section-alt"])}>
          <div className={styles["section-head"]}>
            <div>
              <p className={styles["section-kicker"]}>Groups</p>
              <h2>找到适合自己的训练圈</h2>
            </div>
            <p>不同阶段、不同目标，都能匹配到稳定的小组节奏。</p>
          </div>

          <div className={styles["group-grid"]}>
            {[
              ["力", "力量基础营", "每周 3 练，动作学习、重量记录、训练复盘同步推进。", "3,428 人"],
              ["跑", "城市晨跑队", "工作日前晨跑和周末长距离，按配速分组，不落下新人。", "2,106 人"],
              ["伸", "拉伸恢复室", "久坐、跑后、力量日后的恢复计划，帮身体回到好状态。", "1,874 人"]
            ].map(([icon, title, description, members]) => (
              <article className={cx(styles.card, styles["group-card"])} key={title}>
                <span className={styles["group-icon"]}>{icon}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <div className={styles["group-foot"]}>
                  <span>{members}</span>
                  <button className={styles["chip-button"]} type="button">
                    加入
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="events" className={styles.section}>
          <div className={styles["section-head"]}>
            <div>
              <p className={styles["section-kicker"]}>Events</p>
              <h2>本月线下活动</h2>
            </div>
            <p>用真实见面建立稳定训练关系，活动名额会根据场地容量动态更新。</p>
          </div>

          <div className={styles["event-grid"]}>
            <section className={cx(styles.card, styles["panel-pad"])}>
              <div className={styles.calendar} aria-label="活动日历">
                {[
                  ["1"], ["2"], ["3", "hot"], ["4"], ["5"], ["6", "hot"], ["7"],
                  ["8"], ["9", "today"], ["10"], ["11", "hot"], ["12"], ["13"], ["14", "hot"]
                ].map(([day, status]) => (
                  <span className={cx(styles.day, status && styles[status])} key={day}>
                    {day}
                  </span>
                ))}
              </div>
            </section>

            <section className={cx(styles.card, styles["panel-pad"])}>
              {[
                ["03", "Jul", "户外体能循环课", "上海 · 徐汇滨江 · 32 人已报名"],
                ["09", "Jul", "新手杠铃动作工作坊", "北京 · 朝阳训练馆 · 18 人已报名"],
                ["14", "Jul", "周末 10K 配速跑", "深圳 · 人才公园 · 46 人已报名"]
              ].map(([day, month, title, detail]) => (
                <div className={styles["event-row"]} key={title}>
                  <div className={styles["event-date"]}>
                    {day}
                    <span>{month}</span>
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <div className={styles.meta}>{detail}</div>
                  </div>
                  <button className={styles["chip-button"]} type="button">
                    报名
                  </button>
                </div>
              ))}
            </section>
          </div>
        </section>

        <section id="join" className={cx(styles.section, styles["join-band"])}>
          <div className={styles["join-wrap"]}>
            <div className={styles["join-copy"]}>
              <p className={styles["section-kicker"]}>Join</p>
              <h2>把下一次训练安排进日程</h2>
              <p>选择目标、城市和训练偏好，FitLink 会帮你匹配附近小组与本周挑战。</p>
            </div>

            <form className={styles["join-panel"]} onSubmit={handleSubmit}>
              <h3>创建社区档案</h3>
              <div className={styles["form-grid"]}>
                <div className={styles.field}>
                  <label htmlFor="name">昵称</label>
                  <input id="name" name="name" type="text" placeholder="例如：阿哲" required />
                </div>
                <div className={styles.field}>
                  <label htmlFor="city">城市</label>
                  <input id="city" name="city" type="text" placeholder="例如：杭州" required />
                </div>
                <div className={styles.field}>
                  <label htmlFor="goal">主要目标</label>
                  <select id="goal" name="goal" defaultValue="增肌力量">
                    <option>增肌力量</option>
                    <option>减脂塑形</option>
                    <option>跑步提升</option>
                    <option>拉伸恢复</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="level">训练阶段</label>
                  <select id="level" name="level" defaultValue="刚开始">
                    <option>刚开始</option>
                    <option>规律训练中</option>
                    <option>进阶提升</option>
                  </select>
                </div>
                <div className={cx(styles.field, styles.full)}>
                  <label htmlFor="trainingTime">训练时间段</label>
                  <input id="trainingTime" name="trainingTime" type="text" placeholder="例如：工作日晚上 19:00-21:00" />
                </div>
                <div className={cx(styles.field, styles.full)}>
                  <label htmlFor="message">训练偏好</label>
                  <textarea id="message" name="message" placeholder="喜欢早训、周末约练、偏好小团课等" />
                </div>
              </div>
              <button className={cx(styles.btn, styles["btn-primary"])} type="submit">
                匹配训练小组
              </button>
              <p className={styles["form-note"]} aria-live="polite">
                {formNote}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>FitLink 健身社区</span>
        <span>训练记录 · 同城约练 · 目标挑战</span>
      </footer>
    </>
  );
}
