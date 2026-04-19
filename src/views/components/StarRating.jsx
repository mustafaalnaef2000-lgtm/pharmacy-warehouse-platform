import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import styles from './StarRating.module.css';

const StarRating = ({
  rating = 0,
  onChange,
  readOnly = false,
  size = 'md',
  showValue = false,
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  const displayRating = hoverRating || rating;

  const handleStarClick = (value) => {
    if (!readOnly && onChange) {
      onChange(value);
    }
  };

  return (
    <div className={`${styles.container} ${styles[size]}`}>
      <div
        className={styles.stars}
        onMouseLeave={() => setHoverRating(0)}
      >
        {Array.from({ length: 5 }).map((_, i) => {
          const starValue = i + 1;
          const isFilled = starValue <= displayRating;

          return (
            <button
              key={starValue}
              className={`${styles.star} ${isFilled ? styles.filled : ''}`}
              onClick={() => handleStarClick(starValue)}
              onMouseEnter={() => !readOnly && setHoverRating(starValue)}
              disabled={readOnly}
              aria-label={`تقييم ${starValue} نجوم`}
            >
              {isFilled ? (
                <AiFillStar className={styles.icon} />
              ) : (
                <AiOutlineStar className={styles.icon} />
              )}
            </button>
          );
        })}
      </div>

      {showValue && (
        <span className={styles.value}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

StarRating.propTypes = {
  rating: PropTypes.number,
  onChange: PropTypes.func,
  readOnly: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  showValue: PropTypes.bool,
};

export default StarRating;
