'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [studentNumber, setStudentNumber] = useState('');
  const [showInput, setShowInput] = useState(false);

  const handleStudentSubmit = (e) => {
    e.preventDefault();
    if (studentNumber.trim()) {
      // Handle student number submission
    }
  };

  const handleGuestClick = () => {
    // Handle guest entry
  };

  return (
    <div className="page">
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <div className="stars">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="star" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 50}%`,
            animationDelay: `${Math.random() * 2}s`
          }}></div>
        ))}
      </div>

      <main id="main-content" className="main">
        <div className="contentWithSides">
          {/* Male Character - Left Top Corner */}
          <div className="characterContainer characterLeft">
            <Image
              src="/male-student.png"
              alt="Male student character"
              width={500}
              height={750}
              className="characterImage"
              priority
              unoptimized
            />
          </div>

          <div className="titleContainer">
            <h1 className="title">
              <span className="titleText">OLOPSC</span>
              <span className="subtitle">PIXELVERSE</span>
            </h1>
            <p className="tagline">EXPLORE BEYOND THE SCREEN</p>

            <div className="actions">
              {!showInput ? (
                <>
                  <button
                    className="primaryButton"
                    onClick={() => setShowInput(true)}
                    aria-label="Enter your student number"
                  >
                    Enter Your Student Number
                  </button>
                  <button
                    className="secondaryButton"
                    onClick={handleGuestClick}
                    aria-label="Enter as guest"
                  >
                    Enter as Guest
                  </button>
                </>
              ) : (
                <form onSubmit={handleStudentSubmit} className="studentForm">
                  <label htmlFor="studentNumber" className="label">
                    Student Number
                  </label>
                  <input
                    id="studentNumber"
                    type="text"
                    value={studentNumber}
                    onChange={(e) => setStudentNumber(e.target.value)}
                    className="input"
                    placeholder="ENTER YOUR STUDENT NUMBER
"
                    aria-required="true"
                    autoFocus
                  />
                  <div className="formButtons">
                    <button type="submit" className="submitButton">
                      Enter
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowInput(false);
                        setStudentNumber('');
                      }}
                      className="cancelButton"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Female Character - Right Top Corner */}
          <div className="characterContainer characterRight">
            <Image
              src="/female-student.png"
              alt="Female student character"
              width={500}
              height={750}
              className="characterImage"
              priority
              unoptimized
            />
          </div>
        </div>

        <div className="descriptionContainer">
          <h2 className="sectionTitle">
            <span className="pixelIcon pixelIcon--star"></span>
            What is PixelVerse?
            <span className="pixelIcon pixelIcon--star"></span>
          </h2>
          <p className="descriptionText">
            Pixelverse is a digital, pixel-art campus tour that allows students to navigate the OLOPSC environment virtually. It provides structured access to essential locations and information, supporting smoother orientation and informed campus engagement.
          </p>
        </div>

        <div className="howToPlayContainer">
          <h2 className="sectionTitle">
            <span className="pixelIcon pixelIcon--star"></span>
            How to Play PixelVerse
            <span className="pixelIcon pixelIcon--star"></span>
          </h2>
          <p className="howToPlayText">
            Move with WASD or arrow keys, explore rooms, and press E to interact with staff and NPCs. Discover the campus at your own pace and feel confident for your first day.
          </p>
        </div>

        <div className="videoContainer">
          <video
            className="gameplayVideo"
            controls
            preload="metadata"
            poster=""
          >
            <source src="/gameplay.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </main>
    </div>
  );
}
