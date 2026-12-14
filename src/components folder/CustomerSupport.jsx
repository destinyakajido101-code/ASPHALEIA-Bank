
import "./CustomerSupport.css";
import { FaEnvelope } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";

function CustomerSupport() {
  const [showLabel, setShowLabel] = useState(true);
  const [side, setSide] = useState("right");

  const supportRef = useRef(null);
  const isDragging = useRef(false);
  const hasMoved = useRef(false);
  const startPosition = useRef({ x: 0, y: 0 });
  const dragOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let hideTimer;
    let showTimer;

    const hideLabel = () => {
      setShowLabel(false);

      showTimer = setTimeout(() => {
        setShowLabel(true);
        hideTimer = setTimeout(hideLabel, 4000);
      }, 30000);
    };

    hideTimer = setTimeout(hideLabel, 4000);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(showTimer);
    };
  }, []);

  const handlePointerDown = (e) => {
    const container = supportRef.current;
    const rect = container.getBoundingClientRect();

    isDragging.current = true;
    hasMoved.current = false;

    startPosition.current = {
      x: e.clientX,
      y: e.clientY
    };

    dragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };

    container.style.left = `${rect.left}px`;
    container.style.top = `${rect.top}px`;
    container.style.right = "auto";
    container.style.bottom = "auto";

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;

    const container = supportRef.current;

    const distanceX = Math.abs(
      e.clientX - startPosition.current.x
    );

    const distanceY = Math.abs(
      e.clientY - startPosition.current.y
    );

    if (distanceX > 5 || distanceY > 5) {
      hasMoved.current = true;
    }

    if (!hasMoved.current) return;

    const newX = e.clientX - dragOffset.current.x;
    const newY = e.clientY - dragOffset.current.y;

    const maxX = window.innerWidth - container.offsetWidth;
    const maxY = window.innerHeight - container.offsetHeight;

    const boundedX = Math.max(0, Math.min(newX, maxX));
    const boundedY = Math.max(0, Math.min(newY, maxY));

    container.style.left = `${boundedX}px`;
    container.style.top = `${boundedY}px`;
  };

  const handlePointerUp = () => {
    const container = supportRef.current;

    if (!container || !isDragging.current) return;

    if (hasMoved.current) {
      const rect = container.getBoundingClientRect();

      const buttonMiddle = rect.left + rect.width / 2;
      const screenMiddle = window.innerWidth / 2;

      if (buttonMiddle < screenMiddle) {
        container.style.left = "15px";
        container.style.right = "auto";
        setSide("left");
      } else {
        container.style.left = "auto";
        container.style.right = "15px";
        setSide("right");
      }
    }

    isDragging.current = false;
  };

  const handleClick = (e) => {
    if (hasMoved.current) {
      e.preventDefault();
      hasMoved.current = false;
    }
  };

  return (
    <div
      ref={supportRef}
      className={`customer-support-container ${side}`}
    >
      {showLabel && (
        <span className="customer-support-label">
          Contact Us
        </span>
      )}

      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=destinyakajido101@gmail.com&su=ASPHALEIA%20Customer%20Support&body=Hello%20ASPHALEIA%20Support%20Team,%20I%20need%20assistance%20with..."
        target="_blank"
        rel="noopener noreferrer"
        className="customer-support-button"
        aria-label="Contact ASPHALEIA support"
        draggable="false"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClick={handleClick}
      >
        <FaEnvelope />
      </a>
    </div>
  );
}

export default CustomerSupport;
