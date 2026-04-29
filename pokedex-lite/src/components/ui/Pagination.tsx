import { ChevronLeft, ChevronFirst, ChevronRight, ChevronLast } from 'lucide-react'
import Button from './Button'
import { cn } from '../../utils/cn'

interface PaginationProps {
  currentPage: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
  onPageChange: (page: number) => void
  className?: string
  showPageNumbers?: boolean
  maxVisiblePages?: number
}

export default function Pagination({
  currentPage,
  totalPages,
  hasNextPage,
  hasPreviousPage,
  onPageChange,
  className,
  showPageNumbers = true,
  maxVisiblePages = 5
}: PaginationProps) {
  // Generate page numbers to show
  const getVisiblePages = () => {
    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const halfVisible = Math.floor(maxVisiblePages / 2)
    let start = Math.max(1, currentPage - halfVisible)
    let end = Math.min(totalPages, start + maxVisiblePages - 1)

    // Adjust if we're near the end
    if (end - start + 1 < maxVisiblePages) {
      start = Math.max(1, end - maxVisiblePages + 1)
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  }

  const visiblePages = getVisiblePages()
  const showStartEllipsis = visiblePages[0] > 2
  const showEndEllipsis = visiblePages[visiblePages.length - 1] < totalPages - 1

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page)
    }
  }

  if (totalPages <= 1) {
    return null
  }

  return (
    <div className={cn("flex items-center justify-center space-x-1", className)}>
      {/* First Page */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handlePageChange(1)}
        disabled={!hasPreviousPage}
        className="p-2"
        aria-label="First page"
      >
        <ChevronFirst className="h-4 w-4" />
      </Button>

      {/* Previous Page */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={!hasPreviousPage}
        className="p-2"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {/* Page Numbers */}
      {showPageNumbers && (
        <>
          {/* Show page 1 if not visible */}
          {showStartEllipsis && (
            <>
              <Button
                variant={currentPage === 1 ? "primary" : "ghost"}
                size="sm"
                onClick={() => handlePageChange(1)}
                className="min-w-[2.5rem]"
              >
                1
              </Button>
              <span className="px-2 text-gray-400">...</span>
            </>
          )}

          {/* Visible page numbers */}
          {visiblePages.map((page) => (
            <Button
              key={page}
              variant={page === currentPage ? "primary" : "ghost"}
              size="sm"
              onClick={() => handlePageChange(page)}
              className="min-w-[2.5rem]"
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </Button>
          ))}

          {/* Show last page if not visible */}
          {showEndEllipsis && (
            <>
              <span className="px-2 text-gray-400">...</span>
              <Button
                variant={currentPage === totalPages ? "primary" : "ghost"}
                size="sm"
                onClick={() => handlePageChange(totalPages)}
                className="min-w-[2.5rem]"
              >
                {totalPages}
              </Button>
            </>
          )}
        </>
      )}

      {/* Next Page */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={!hasNextPage}
        className="p-2"
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {/* Last Page */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handlePageChange(totalPages)}
        disabled={!hasNextPage}
        className="p-2"
        aria-label="Last page"
      >
        <ChevronLast className="h-4 w-4" />
      </Button>
    </div>
  )
}
