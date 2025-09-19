import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Share,
  Flag,
  MoreVertical,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Download,
  Copy,
  ExternalLink,
  Shield,
  AlertTriangle,
  Heart,
  Zap,
  Ban,
  ArrowLeft,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { Textfit } from "react-textfit";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Mousewheel } from "swiper/modules";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPostsStart,
  fetchPostsSuccess,
  fetchPostsFailure,
} from "../services/slices/postSlice";
import { posts } from "../posts"; // local data

const Detail = () => {
  const navigate = useNavigate();
  const param = useParams();
  const swiperRef = useRef(null);

  const dispatch = useDispatch();
  const { posts: allPosts, loading, error } = useSelector(
    (state) => state.post
  );

  // fetch posts from redux (local data for now)
  useEffect(() => {
    dispatch(fetchPostsStart());
    try {
      dispatch(fetchPostsSuccess(posts)); // local posts
    } catch (err) {
      dispatch(fetchPostsFailure("Failed to load posts"));
    }
  }, [dispatch]);

  // UI states
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [followed, setFollowed] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showReportMenu, setShowReportMenu] = useState(false);
   const outerSwiperRef = useRef(null);

  // Extract params
  const postId = parseInt(param.id.split(",")[0]);
  const storyIndex = parseInt(param.id.split(",")[1]) - 1;

  // ✅ Optimized: reorder posts using Redux data
  const reorderedPosts = useMemo(() => {
    if (!allPosts || allPosts.length === 0) return [];

    const targetPostIndex = allPosts.findIndex((post) => post.id === postId);
    if (targetPostIndex === -1) return allPosts;

    const postsCopy = [...allPosts];
    const targetPost = { ...postsCopy[targetPostIndex] };

    if (targetPost.stories?.length > storyIndex) {
      const targetStory = targetPost.stories[storyIndex];
      const otherStories = targetPost.stories.filter(
        (_, idx) => idx !== storyIndex
      );
      targetPost.stories = [targetStory, ...otherStories];
    }

    const otherPosts = postsCopy.filter((_, idx) => idx !== targetPostIndex);
    return [targetPost, ...otherPosts];
  }, [postId, storyIndex, allPosts]);

  // ✅ Optimized: Swiper video handling
  useEffect(() => {
    if (!swiperRef.current) return;
    const swiper = swiperRef.current;

    const handleSlideChange = () => {
      swiper.slides.forEach((slide, index) => {
        const video = slide.querySelector("video");
        if (!video) return;

        if (index === swiper.activeIndex) {
          video.muted = isMuted;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });

      // preload next video
      const nextSlide = swiper.slides[swiper.activeIndex + 1];
      if (nextSlide) {
        const nextVideo = nextSlide.querySelector("video");
        if (nextVideo) nextVideo.load();
      }
    };

    handleSlideChange();
    swiper.on("slideChange", handleSlideChange);

    return () => {
      if (!swiper.destroyed) swiper.off("slideChange", handleSlideChange);
    };
  }, [isMuted]);

  // Handlers
  const handleLike = () => {
    if (disliked) setDisliked(false);
    setLiked(!liked);
  };

  const handleDislike = () => {
    if (liked) setLiked(false);
    setDisliked(!disliked);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <>
      <Swiper
        direction="vertical"
        slidesPerView={1}
        spaceBetween={0}
        lazy={true}
        style={{ height: "100vh" }}
        onSwiper={(swiper) => (outerSwiperRef.current = swiper)}
        modules={[Mousewheel]}
      >
        {reorderedPosts.map((post, postIndex) => (
          <SwiperSlide key={`post-${post.id}-${postIndex}`}>
            <Swiper
              direction="horizontal"
              slidesPerView={1}
              lazy={true}
              spaceBetween={0}
              style={{ height: "100vh" }}
              modules={[Mousewheel]}
              nested={true} // ✅ prevent outer swiper conflict
            resistanceRatio={0}
            >
              {post.stories?.map((story, storyIndexInner) => (
                <SwiperSlide key={`story-${post.id}-${storyIndexInner}`}>
                  <div
                    className="shorts-container"
                    onClick={(e) => {
                      if (
                        !e.target.closest(".more-menu") &&
                        !e.target.closest(".report-menu") &&
                        !e.target.closest(".action-btn")
                      ) {
                        setShowMoreMenu(false);
                        setShowReportMenu(false);
                      }
                    }}
                  >
                    <div className="back-btn">
                      <ArrowLeft onClick={() => navigate(-1)} />
                    </div>

                    {/* Video Area */}
                    <div className="video-area">
                      <Textfit
                        mode="multi"
                        min={12}
                        max={55}
                        style={{
                          height: "100%",
                          width: "100%",
                          textAlign: "center",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        {story?.answer}
                      </Textfit>

                      {!isPlaying && (
                        <div
                          className="play-overlay"
                          onClick={() => setIsPlaying(true)}
                        >
                          <Play size={32} className="text-dark" />
                        </div>
                      )}

                      <div className="video-controls">
                        <button
                          className="control-btn"
                          onClick={() => setIsPlaying(!isPlaying)}
                          title={isPlaying ? "Pause" : "Play"}
                        >
                          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                        </button>
                        <button
                          className="control-btn"
                          onClick={() => setIsMuted(!isMuted)}
                          title={isMuted ? "Unmute" : "Mute"}
                        >
                          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                        </button>
                      </div>
                    </div>

                    {/* Action Sidebar */}
                    <div className="action-sidebar">
                      <button
                        className={`action-btn ${
                          liked ? "active like-btn" : ""
                        }`}
                        onClick={handleLike}
                        title="Like"
                      >
                        <ThumbsUp size={24} />
                      </button>
                      <div className="action-count">{story?.likes}</div>

                      <button
                        className={`action-btn ${
                          disliked ? "active dislike-btn" : ""
                        }`}
                        onClick={handleDislike}
                        title="Dislike"
                      >
                        <ThumbsDown size={24} />
                      </button>
                      <div className="action-count">{story?.dislikes}</div>

                      <button className="action-btn" title="Comment">
                        <MessageCircle size={24} />
                      </button>
                      <div className="action-count">{story?.comments}</div>

                      <button className="action-btn" title="Share">
                        <Share size={24} />
                      </button>
                      <div className="action-count">{story?.shares}</div>

                      <button
                        className="action-btn"
                        title="More"
                        onClick={() => setShowMoreMenu(!showMoreMenu)}
                      >
                        <MoreVertical size={24} />
                      </button>

                      {/* More Menu */}
                      {showMoreMenu && (
                        <div className="more-menu">
                          <button className="menu-item">
                            <Download size={18} /> Download
                          </button>
                          <button className="menu-item">
                            <Copy size={18} /> Copy link
                          </button>
                          <button className="menu-item">
                            <ExternalLink size={18} /> Open in new tab
                          </button>
                          <div className="menu-separator"></div>
                          <button
                            className="menu-item"
                            onClick={() => {
                              setShowMoreMenu(false);
                              setShowReportMenu(true);
                            }}
                          >
                            <Flag size={18} /> Report
                          </button>
                          <button className="menu-item">
                            <Ban size={18} /> Not interested
                          </button>
                        </div>
                      )}

                      {/* Report Menu */}
                      {showReportMenu && (
                        <div className="report-menu">
                          <button
                            className="back-btn"
                            onClick={() => {
                              setShowReportMenu(false);
                              setShowMoreMenu(true);
                            }}
                          >
                            <ArrowLeft size={18} /> <span className="ms-2">Back</span>
                          </button>

                          <div className="report-header">
                            <p className="report-title">Report video</p>
                            <p className="report-subtitle">
                              Tell us why you're reporting this video
                            </p>
                          </div>

                          <button className="report-option">
                            <Shield size={18} />
                            <div className="report-option-content">
                              <p className="report-option-title">
                                Violent or repulsive content
                              </p>
                              <p className="report-option-desc">
                                Content that promotes violence or hatred
                              </p>
                            </div>
                          </button>

                          <button className="report-option">
                            <AlertTriangle size={18} />
                            <div className="report-option-content">
                              <p className="report-option-title">
                                Hateful or abusive content
                              </p>
                              <p className="report-option-desc">
                                Content that promotes hatred or abuse
                              </p>
                            </div>
                          </button>

                          <button className="report-option">
                            <Heart size={18} />
                            <div className="report-option-content">
                              <p className="report-option-title">
                                Harassment or bullying
                              </p>
                              <p className="report-option-desc">
                                Content intended to harass or bully
                              </p>
                            </div>
                          </button>

                          <button className="report-option">
                            <Zap size={18} />
                            <div className="report-option-content">
                              <p className="report-option-title">
                                Harmful or dangerous acts
                              </p>
                              <p className="report-option-desc">
                                Content showing dangerous activities
                              </p>
                            </div>
                          </button>

                          <button className="report-option">
                            <Copy size={18} />
                            <div className="report-option-content">
                              <p className="report-option-title">Misinformation</p>
                              <p className="report-option-desc">
                                False or misleading content
                              </p>
                            </div>
                          </button>

                          <button className="report-option">
                            <Ban size={18} />
                            <div className="report-option-content">
                              <p className="report-option-title">
                                Spam or misleading
                              </p>
                              <p className="report-option-desc">
                                Unwanted repetitive content
                              </p>
                            </div>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Video Information */}
                    <div className="video-info">
                      <div className="author-section">
                        <img
                          src={post?.avatar}
                          alt={story?.name}
                          className="author-avatar"
                        />
                        <div className="author-info">
                          <p className="author-name">{story?.name}</p>
                          <p className="author-meta">{story?.followers}</p>
                        </div>
                        <button
                          className={`follow-btn ${followed ? "following" : ""}`}
                          onClick={() => setFollowed(!followed)}
                        >
                          {followed ? "Following" : "Follow"}
                        </button>
                      </div>

                      <div className="video-title">{post?.description}</div>
                      <div className="video-stats">
                        {story?.views} • {story?.timeAgo}
                      </div>
                    </div>

                    <div className="progress-bar">
                      <div className="progress-fill"></div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default Detail;
