import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Folder from './Folder'
import Crosshair from './Crosshair'
import Magnet from './Magnet'
import SpotlightCard from './SpotlightCard'
import { categories, projects } from './work-projects.json'
import { useWorkReveals } from './motion'
import './WorkGallery.css'

const categoryLabels = Object.fromEntries(categories.map(({ id, label }) => [id, label]))
const media = (file) => import.meta.env.BASE_URL + 'media/projects/' + file
const thumbnail = (file) => import.meta.env.BASE_URL + 'media/project-thumbs/' + file.replace(/\.[^.]+$/, '.webp')

const folderColors = {
  packaging: '#b45b40',
  poster: '#c67a40',
  cultural: '#967746',
  ip: '#a75445',
  illustration: '#76586b',
  photography: '#4e6c62',
  motion: '#b9614d',
  editorial: '#8c6b60',
}

function ProjectCard({ project, cardWidth, onOpen }) {
  const summary = project.type === 'video'
    ? (project.videos ? project.videos.length + ' 条视频' : '视频')
    : project.type === 'book' ? `${project.items.length} 页` : `${project.items.length} 张图`
  const files = project.coverSequence
    ?? [project.cover, ...(project.items ?? []).filter((file) => file !== project.cover).slice(0, 2)]
  const previews = project.videos
    ? project.videos.map((video, page) => ({ title: video.title, image: thumbnail(video.cover), page }))
    : files.map((file) => {
        const page = Math.max(0, project.items?.indexOf(file) ?? 0)
        const unit = project.type === 'book' ? '页' : '张图'
        return {
          title: project.items ? `${project.title} · 第 ${page + 1} ${unit}` : project.title,
          image: thumbnail(file),
          page,
        }
      })
  const size = Math.min(1.15, (cardWidth - 24) / Math.max(252, previews.length * 127))

  return (
    <li>
      <SpotlightCard
        className="portfolio-card"
        spotlightColor="#ff9464"
        intensity={0.38}
        spotlightSize={300}
        borderGlow={0.85}
        proximity={56}
        style={{ '--spotlight-card-surface': 'var(--surface)', '--spotlight-card-border': 'var(--line)' }}
      >
        <div className="portfolio-card-art">
          <Folder
            ariaLabel={project.title}
            items={previews}
            variant="solid"
            color={folderColors[project.category] ?? '#b9614d'}
            size={size}
            draggable={false}
            zoomOnClick={false}
            intro={false}
            onItemClick={(item) => onOpen(item.page)}
          />
        </div>
        <button className="portfolio-card-action" type="button" aria-haspopup="dialog" onClick={() => onOpen(0)}>
          <span className="portfolio-card-caption">
            <strong>{project.title}</strong>
            <span className="portfolio-card-meta">{categoryLabels[project.category]}<span>{summary}</span></span>
          </span>
        </button>
      </SpotlightCard>
    </li>
  )
}

function ProjectViewer({ project, initialPage, onClose }) {
  const dialogRef = useRef(null)
  const viewerRef = useRef(null)
  const videoRef = useRef(null)
  const [page, setPage] = useState(initialPage)
  const isVideo = project.type === 'video'
  const isBook = project.type === 'book'
  const pageCount = project.items?.length ?? 0
  const activeImage = project.items?.[page]
  const activeVideo = project.videos?.[page] ?? project

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  function turnPage(step) {
    setPage((current) => Math.max(0, Math.min(pageCount - 1, current + step)))
  }

  function handleKeys(event) {
    if (pageCount <= 1 || event.target.tagName === 'SELECT') return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      turnPage(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-dialog"
      aria-labelledby="project-viewer-title"
      onClose={() => {
        videoRef.current?.pause()
        onClose()
      }}
      onKeyDown={handleKeys}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current.close()
      }}
    >
      <div className="portfolio-viewer" ref={viewerRef}>
        <Crosshair containerRef={viewerRef} className="crosshair-dialog" hideCursor showCoordinates={false} />
        <header className="portfolio-viewer-header">
          <div>
            <span>{categoryLabels[project.category]}</span>
            <h3 id="project-viewer-title">{project.title}</h3>
          </div>
          <Magnet maxOffset={4}>
            <button className="button button-outline" type="button" autoFocus onClick={() => dialogRef.current.close()}>关闭</button>
          </Magnet>
        </header>

        {project.videos?.length > 1 && (
          <div className="portfolio-video-list" role="group" aria-label="选择动态海报">
            {project.videos.map((video, index) => (
              <Magnet key={video.video} maxOffset={3}>
                <button
                  className="portfolio-filter"
                  type="button"
                  aria-pressed={page === index}
                  onClick={() => {
                    if (page !== index) {
                      videoRef.current?.pause()
                      setPage(index)
                    }
                  }}
                >
                  {video.title}
                </button>
              </Magnet>
            ))}
          </div>
        )}

        <div className="portfolio-viewer-media">
          {isVideo ? (
            <video key={activeVideo.video} ref={videoRef} controls playsInline preload="metadata" poster={media(activeVideo.cover)} src={media(activeVideo.video)} aria-label={activeVideo.title} />
          ) : (
            <img key={activeImage} src={media(activeImage)} alt={`${project.title}，第 ${page + 1} ${isBook ? '页' : '张图'}`} />
          )}
        </div>

        {!isVideo && (
          <footer className="portfolio-viewer-footer">
            {pageCount > 1 && (
              <div className="portfolio-pagination">
                <Magnet maxOffset={3} disabled={page === 0}>
                  <button className="button button-outline" type="button" disabled={page === 0} onClick={() => turnPage(-1)}>
                    {isBook ? '上一页' : '上一张'}
                  </button>
                </Magnet>
                <select aria-label={isBook ? '跳到指定页' : '跳到指定图片'} value={page} onChange={(event) => setPage(Number(event.target.value))}>
                  {project.items.map((item, index) => (
                    <option key={item} value={index}>{`${index + 1} / ${pageCount}`}</option>
                  ))}
                </select>
                <Magnet maxOffset={3} disabled={page === pageCount - 1}>
                  <button className="button button-outline" type="button" disabled={page === pageCount - 1} onClick={() => turnPage(1)}>
                    {isBook ? '下一页' : '下一张'}
                  </button>
                </Magnet>
              </div>
            )}
            <a className="portfolio-full-image" href={media(activeImage)} target="_blank" rel="noreferrer">查看大图</a>
          </footer>
        )}
      </div>
    </dialog>
  )
}

export default function WorkGallery() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selection, setSelection] = useState(null)
  const [cardWidth, setCardWidth] = useState(320)
  const gridRef = useRef(null)
  useWorkReveals(gridRef, activeCategory)

  useLayoutEffect(() => {
    const grid = gridRef.current
    const measure = () => {
      const width = parseFloat(getComputedStyle(grid).gridTemplateColumns)
      if (width > 24) setCardWidth(width)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(grid)
    return () => observer.disconnect()
  }, [])
  const visibleProjects = activeCategory === 'all' ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <>
      <div className="portfolio-toolbar">
        <div className="portfolio-filters" role="group" aria-label="作品分类">
          {[{ id: 'all', label: '全部' }, ...categories].map(({ id, label }) => (
            <Magnet key={id} maxOffset={3}>
              <button className="portfolio-filter" type="button" aria-pressed={activeCategory === id} onClick={() => setActiveCategory(id)}>
                {label}
              </button>
            </Magnet>
          ))}
        </div>
        <p className="portfolio-result" aria-live="polite">{visibleProjects.length} 个项目</p>
      </div>

      <ul className="portfolio-grid" ref={gridRef}>
        {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} cardWidth={cardWidth} onOpen={(page) => setSelection({ project, page })} />)}
      </ul>

      {selection && <ProjectViewer key={selection.project.id} project={selection.project} initialPage={selection.page} onClose={() => setSelection(null)} />}
    </>
  )
}
