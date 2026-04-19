import React, { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import {
  AiOutlineUpload,
  AiOutlineFile,
  AiOutlineClose,
} from 'react-icons/ai';
import styles from './FileUpload.module.css';

const FileUpload = ({
  accept,
  maxSize = 5242880, // 5MB in bytes
  onUpload,
  preview = true,
  multiple = false,
  label,
}) => {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    processFiles(droppedFiles);
  };

  const handleFileInputChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    processFiles(selectedFiles);
  };

  const processFiles = (newFiles) => {
    const validFiles = newFiles.filter((file) => {
      if (file.size > maxSize) {
        return false;
      }
      return true;
    });

    if (!multiple && validFiles.length > 0) {
      setFiles([validFiles[0]]);
    } else {
      setFiles((prev) => [...prev, ...validFiles]);
    }

    if (onUpload) {
      setUploading(true);
      onUpload(validFiles).finally(() => setUploading(false));
    }
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const getPreview = (file) => {
    if (file.type.startsWith('image/')) {
      return (
        <img
          src={URL.createObjectURL(file)}
          alt={file.name}
          className={styles.preview}
        />
      );
    }
    return (
      <div className={styles.filePreview}>
        <AiOutlineFile className={styles.fileIcon} />
      </div>
    );
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 بايت';
    const k = 1024;
    const sizes = ['بايت', 'كيلوبايت', 'ميجابايت'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      Math.round((bytes / Math.pow(k, i)) * 100) / 100 +
      ' ' +
      sizes[i]
    );
  };

  return (
    <div className={styles.container}>
      {label && (
        <label className={styles.label}>{label}</label>
      )}

      <div
        className={`${styles.dropZone} ${
          isDragging ? styles.dragging : ''
        }`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileInputChange}
          multiple={multiple}
          accept={accept}
          className={styles.input}
          disabled={uploading}
        />

        <div className={styles.content}>
          <AiOutlineUpload className={styles.icon} />
          <p className={styles.text}>
            اسحب الملفات هنا أو
            <button
              type="button"
              className={styles.browseButton}
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              اختر من جهازك
            </button>
          </p>
          <p className={styles.hint}>
            الحد الأقصى للحجم:{' '}
            {formatFileSize(maxSize)}
          </p>
        </div>
      </div>

      {files.length > 0 && (
        <div className={styles.fileList}>
          {files.map((file, index) => (
            <div key={index} className={styles.fileItem}>
              {preview && (
                <div className={styles.filePreviewContainer}>
                  {getPreview(file)}
                </div>
              )}

              <div className={styles.fileInfo}>
                <p className={styles.fileName}>{file.name}</p>
                <p className={styles.fileSize}>
                  {formatFileSize(file.size)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => removeFile(index)}
                className={styles.removeButton}
                disabled={uploading}
                aria-label="حذف الملف"
              >
                <AiOutlineClose />
              </button>
            </div>
          ))}
        </div>
      )}

      {uploading && (
        <div className={styles.uploading}>
        جاري التحميل...
        </div>
      )}
    </div>
  );
};

FileUpload.propTypes = {
  accept: PropTypes.string,
  maxSize: PropTypes.number,
  onUpload: PropTypes.func,
  preview: PropTypes.bool,
  multiple: PropTypes.bool,
  label: PropTypes.string,
};

export default FileUpload;
