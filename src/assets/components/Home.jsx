import { Youtube } from "lucide-react";
import React, { useEffect, useRef, useState, useLayoutEffect } from "react";
import { User, Eye, MoreVertical } from "lucide-react";
import { useNavigate } from "react-router";
import { Link } from "react-router";
import { posts } from "../../assets/posts";

const Home = () => {
  return (
    <div>
      <BootstrapFeed />
    </div>
  );
};

export default Home;

const BootstrapFeed = () => {
  const navigate = useNavigate();

  const gradientClasses = [
    "gradient-1",
    "gradient-2",
    "gradient-3",
    "gradient-4",
    "gradient-5",
    "gradient-6",
    "gradient-7",
    "gradient-8",
    "gradient-9",
    "gradient-10",
    "gradient-11",
    "gradient-12",
    "gradient-13",
    "gradient-14",
    "gradient-15",
    "gradient-16",
    "gradient-17",
    "gradient-18",
    "gradient-19",
    "gradient-20",
  ];

  const getRandomGradient = () => {
    return gradientClasses[Math.floor(Math.random() * gradientClasses.length)];
  };

  return (
    <>
      <div className="feed-container container-fluid p-0 pt-5">
        {posts.map((post) => (
          <div key={post.id} className="post-card mb-4">
            {/* Post Header */}
            <div className="d-flex align-items-center p-3 border-bottom">
              <div className="position-relative">
                <img
                  src={post.avatar}
                  alt={post.name}
                  className="avatar rounded-circle"
                />
              </div>
              <div className="flex-grow-1 d-flex flex-column justify-content-center">
                <div className="post-description mb-0 d-flex justify-content-between align-items-center">
                  <ExpandableText text={post.description} />
                </div>
                <small className="text-muted fw-bold">@{post.name}</small>
              </div>
              <div className="d-flex flex-column justify-content-center">
                <button className="more-btn">
                   {/* <button className="btn btn-dark rounded-5 replyBtn">
                    Reply
                  </button>  */}
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>

            {/* Post Description */}
            <div className="px-3 py-3">
              {/* <p className="post-description mb-0">{post.description}</p> */}
            </div>

            {/* Horizontal Scrolling Stories */}
            <div className="pb-3">
              <div className="story-container d-flex gap-3 px-3">
                {post.stories.map((story) => (
                  <div
                    key={story.id}
                    className={`story-card ${
                      story.gradient || getRandomGradient()
                    } text-decoration-none`}
                    onClick={() =>
                      navigate(`/detail/${[post.id, story.id].join(",")}`)
                    }
                  >
                    <div className="d-flex flex-column h-100 story-card-main">
                      {/* Story Header */}

                      <p className="text-center Answer">{story.answer}</p>

                      {/* Story Footer - Only Views */}
                      <div className="story-footer">
                        <div className="story-views">
                          <Eye size={16} className="me-2" />
                          {story.views}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

const ExpandableText = ({ text, lines = 2 }) => {
  const ref = useRef(null);

  const [isExpanded, setIsExpanded] = useState(false);
  const [clampActive, setClampActive] = useState(true); // controls -webkit-line-clamp
  const [collapsedH, setCollapsedH] = useState(0);
  const [fullH, setFullH] = useState(0);
  const [showToggle, setShowToggle] = useState(false);

  // measure heights whenever text changes
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    // temporarily remove class that clamps so we can measure full height correctly
    const hadClamp = el.classList.contains("clamped");
    if (hadClamp) el.classList.remove("clamped");

    // force reflow and measure full height:
    const full = el.scrollHeight;

    // compute a reliable line-height:
    const cs = window.getComputedStyle(el);
    let lineHeight = parseFloat(cs.lineHeight);
    if (Number.isNaN(lineHeight)) {
      // fallback: measure a temporary off-screen element with same font
      const temp = document.createElement("div");
      temp.style.position = "absolute";
      temp.style.visibility = "hidden";
      temp.style.whiteSpace = "nowrap";
      temp.style.font = cs.font; // copy font shorthand
      temp.innerText = "A";
      document.body.appendChild(temp);
      lineHeight = temp.getBoundingClientRect().height || 16;
      document.body.removeChild(temp);
    }

    const collapsed = Math.ceil(lineHeight * lines);

    // restore clamp class state
    if (hadClamp) el.classList.add("clamped");

    setFullH(full);
    setCollapsedH(collapsed);
    setShowToggle(full > collapsed + 1); // show toggle only if content taller than collapsed
    setClampActive(!isExpanded); // keep clamp active when collapsed
  }, [text, lines, isExpanded]);

  const maxHeight = isExpanded ? `${fullH}px` : `${collapsedH}px`;

  const onToggle = () => {
    // EXPAND:
    if (!isExpanded) {
      // remove clamp first so element can grow during animation
      setClampActive(false);
      // next animation frame set expanded so max-height animates to fullH
      requestAnimationFrame(() => setIsExpanded(true));
    } else {
      // COLLAPSE:
      // set maxHeight to collapsedH (will animate). We keep clamp off during animation
      setIsExpanded(false);
      // when transition ends we will enable the clamp in onTransitionEnd
    }
  };

  function handleTransitionEnd(e) {
    // only run on max-height transitions
    if (e.propertyName !== "max-height") return;
    if (!isExpanded) {
      // finished collapsing -> turn clamp on to show ellipsis
      setClampActive(true);
    } else {
      // finished expanding -> optionally keep clamp off (already off)
      // If you want the container to be fully flexible after expand (no fixed maxHeight),
      // you could set inline style maxHeight to 'none' here. But using px is stable.
    }
  }

  return (
    <div className="expandable-text-wrapper">
      <div
        ref={ref}
        className={`expandable-text ${clampActive ? "clamped" : ""}`}
        style={{ maxHeight }}
        onTransitionEnd={handleTransitionEnd}
        aria-expanded={isExpanded}
      >
        <div className="expandable-text-inner">{text}</div>
      </div>

      {showToggle && (
        <button
          className="btn btn-link p-0 mt-2 expand-toggle"
          style={{ fontSize: "14px" }}
          onClick={onToggle}
          aria-label={isExpanded ? "Show less" : "Show more"}
        >
          {isExpanded ? "Show Less" : "Show More"}
          <span className={`chev ${isExpanded ? "open" : ""}`} aria-hidden>
            ▾
          </span>
        </button>
      )}
    </div>
  );
};
