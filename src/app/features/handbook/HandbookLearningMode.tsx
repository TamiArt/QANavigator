import * as React from "react";
import { ArrowLeft, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, GraduationCap, List, Pin, Search, X } from "lucide-react";
import { MarkdownView } from "../../components/shared";
import { useLocalStorage } from "../../hooks/use-local-storage";
import { STORAGE_KEYS } from "../../core/constants";
import { isHandbookLearningProgressStorageValue } from "../../core/storage-validators";
import { HANDBOOK_LEARNING_MODULES, getLearningLessonContent } from "./handbook-learning";
import { LearningInfographic } from "./LearningInfographic";
import { useApp } from "../../core/app-context";
import { translate, getModuleTitle } from "../../core/i18n";
import { getLearningLessonTitle } from "./handbook-learning";
import { HighlightedText, normalizeSearchQuery, SearchMatches } from "../../components/handbook/SearchHighlights";
import { getLearningDeepLink, parseLearningDeepLink } from "./handbook-deep-links";

interface LearningProgress {
  completedLessonIds: string[];
}

const INITIAL_PROGRESS: LearningProgress = { completedLessonIds: [] };

export function HandbookLearningMode({ onBack }: { onBack: () => void }) {
  const { language } = useApp();
  const [progress, setProgress] = useLocalStorage<LearningProgress>(
    STORAGE_KEYS.handbookLearningProgress,
    INITIAL_PROGRESS,
    isHandbookLearningProgressStorageValue,
  );
  const initialDeepLink = typeof window !== "undefined" ? parseLearningDeepLink(window.location.hash) : null;
  const [moduleIndex, setModuleIndex] = React.useState(initialDeepLink?.moduleIndex ?? 0);
  const [activeIndex, setActiveIndex] = React.useState(initialDeepLink?.lessonIndex ?? 0);
  const [search, setSearch] = React.useState("");
  const [isQuickNavigationExpanded, setIsQuickNavigationExpanded] = React.useState(true);
  const [isQuickNavigationPinned, setIsQuickNavigationPinned] = React.useState(false);
  const lessonArticleRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const syncLessonFromHash = () => {
      const target = parseLearningDeepLink(window.location.hash);
      if (!target) return;
      setModuleIndex(target.moduleIndex);
      setActiveIndex(target.lessonIndex);
      if (!isQuickNavigationPinned) setIsQuickNavigationExpanded(false);
    };

    window.addEventListener("hashchange", syncLessonFromHash);
    return () => window.removeEventListener("hashchange", syncLessonFromHash);
  }, [isQuickNavigationPinned]);

  const module = HANDBOOK_LEARNING_MODULES[moduleIndex] ?? HANDBOOK_LEARNING_MODULES[0];
  const completed = new Set(progress.completedLessonIds);
  const activeLesson = module.lessons[activeIndex];

  React.useEffect(() => {
    if (!activeLesson) return;
    const nextHash = getLearningDeepLink(module.id, activeLesson.id);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}${nextHash}`);
    }
  }, [module.id, activeLesson?.id]);
  const completedCount = module.lessons.filter((lesson) => completed.has(lesson.id)).length;
  const progressPercent = module.lessons.length
    ? Math.round((completedCount / module.lessons.length) * 100)
    : 0;
  const allLessons = HANDBOOK_LEARNING_MODULES.flatMap((item) => item.lessons);
  const totalCompletedCount = allLessons.filter((lesson) => completed.has(lesson.id)).length;
  const totalProgressPercent = allLessons.length
    ? Math.round((totalCompletedCount / allLessons.length) * 100)
    : 0;
  const normalizedSearch = normalizeSearchQuery(search);
  const searchResults = React.useMemo(() => {
    const query = normalizedSearch.toLocaleLowerCase("ru");
    if (!query) return [];

    return HANDBOOK_LEARNING_MODULES.flatMap((searchModule, searchModuleIndex) => {
      const moduleTitle = getModuleTitle(language, searchModule.id, searchModule.title);
      return searchModule.lessons.flatMap((lesson, lessonIndex) => {
        const lessonTitle = getLearningLessonTitle(lesson, language);
        const lessonContent = getLearningLessonContent(lesson, language);
        const searchableText = `${moduleTitle}\\n${lessonTitle}\\n${lessonContent}`.toLocaleLowerCase("ru");
        return searchableText.includes(query)
          ? [{ moduleIndex: searchModuleIndex, lessonIndex, moduleTitle, lessonTitle, lessonContent, lessonId: lesson.id }]
          : [];
      });
    });
  }, [normalizedSearch, language]);

  const scrollToLesson = () => {
    requestAnimationFrame(() => {
      lessonArticleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const selectModule = (index: number) => {
    setModuleIndex(index);
    setActiveIndex(0);
    if (!isQuickNavigationPinned) setIsQuickNavigationExpanded(false);
    scrollToLesson();
  };

  const selectLesson = (index: number) => {
    setActiveIndex(index);
    if (!isQuickNavigationPinned) setIsQuickNavigationExpanded(false);
    scrollToLesson();
  };

  const isFirstLesson = moduleIndex === 0 && activeIndex === 0;
  const isLastLesson = module.lessons.length > 0
    && moduleIndex === HANDBOOK_LEARNING_MODULES.length - 1
    && activeIndex === module.lessons.length - 1;

  const markCompleted = () => {
    if (!activeLesson || completed.has(activeLesson.id)) return;
    setProgress({
      completedLessonIds: [...new Set([...progress.completedLessonIds, activeLesson.id])],
    });
  };

  const goPrevious = () => {
    if (!isQuickNavigationPinned) setIsQuickNavigationExpanded(false);
    if (module.lessons.length === 0) {
      const previousModuleIndex = moduleIndex - 1;
      if (previousModuleIndex >= 0) {
        setModuleIndex(previousModuleIndex);
        setActiveIndex(Math.max(0, HANDBOOK_LEARNING_MODULES[previousModuleIndex].lessons.length - 1));
      }
    } else if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    } else if (moduleIndex > 0) {
      const previousModuleIndex = moduleIndex - 1;
      setModuleIndex(previousModuleIndex);
      setActiveIndex(Math.max(0, HANDBOOK_LEARNING_MODULES[previousModuleIndex].lessons.length - 1));
    }
    scrollToLesson();
  };

  const goNext = () => {
    if (!isQuickNavigationPinned) setIsQuickNavigationExpanded(false);
    markCompleted();
    if (module.lessons.length === 0) {
      if (moduleIndex < HANDBOOK_LEARNING_MODULES.length - 1) {
        setModuleIndex(moduleIndex + 1);
        setActiveIndex(0);
      }
    } else if (activeIndex < module.lessons.length - 1) {
      setActiveIndex(activeIndex + 1);
    } else if (moduleIndex < HANDBOOK_LEARNING_MODULES.length - 1) {
      setModuleIndex(moduleIndex + 1);
      setActiveIndex(0);
    }
    scrollToLesson();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" /> {translate(language, "learning.back")}
        </button>
        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <GraduationCap className="w-4 h-4" />
            {translate(language, "learning.courseProgress")}: {totalCompletedCount}/{allLessons.length} ({totalProgressPercent}%)
          </span>
          <span>{translate(language, "learning.moduleProgress")}: {completedCount}/{module.lessons.length} ({progressPercent}%)</span>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-foreground">{getModuleTitle(language, module.id, module.title)}</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {translate(language, "learning.description")}
        </p>
      </div>

      <section className="rounded-xl border border-border bg-card p-3 space-y-3" aria-label={language === "en" ? "Search lessons" : "Поиск по урокам"}>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={language === "en" ? "Search lessons and topics..." : "Поиск по урокам и темам..."}
            aria-label={language === "en" ? "Search lessons and topics" : "Поиск по урокам и темам"}
            className="w-full rounded-lg border border-border bg-input-background py-2 pl-9 pr-10 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label={language === "en" ? "Clear search" : "Очистить поиск"}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {normalizedSearch && (
          <div className="space-y-2" aria-live="polite">
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>{language === "en" ? "Search results" : "Результаты поиска"}</span>
              <span>{searchResults.length}</span>
            </div>
            {searchResults.length === 0 ? (
              <p className="rounded-lg bg-muted/40 px-3 py-3 text-sm text-muted-foreground">
                {language === "en" ? "Nothing found. Try another query." : "Ничего не найдено. Попробуйте изменить запрос."}
              </p>
            ) : (
              <div className="max-h-80 space-y-2 overflow-y-auto">
                {searchResults.map((result) => {
                  const openResult = () => {
                    setModuleIndex(result.moduleIndex);
                    setActiveIndex(result.lessonIndex);
                    setSearch("");
                    if (!isQuickNavigationPinned) setIsQuickNavigationExpanded(false);
                    scrollToLesson();
                  };

                  return (
                    <div
                      key={result.lessonId}
                      role="button"
                      tabIndex={0}
                      onClick={openResult}
                      onKeyDown={(event) => {
                        if (event.target !== event.currentTarget || (event.key !== "Enter" && event.key !== " ")) return;
                        event.preventDefault();
                        openResult();
                      }}
                      className="cursor-pointer rounded-lg border border-border px-3 py-2 text-left transition-colors hover:border-primary/50 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span className="block text-[11px] text-muted-foreground"><HighlightedText text={result.moduleTitle} query={normalizedSearch} /></span>
                      <span className="mt-0.5 block text-sm font-medium text-foreground">
                        <HighlightedText text={result.lessonTitle} query={normalizedSearch} />
                      </span>
                      <SearchMatches content={result.lessonContent} query={normalizedSearch} onSelect={() => openResult()} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      <nav
        aria-label={language === "en" ? "Module and lesson navigation" : "Навигация по модулям и темам"}
        className="sticky top-2 z-20 rounded-2xl border border-border bg-card/95 px-3 py-2 shadow-sm backdrop-blur"
      >
        <div className="flex min-h-8 w-full items-center justify-between gap-2">
          <button
            type="button"
            aria-expanded={isQuickNavigationExpanded}
            aria-controls="learning-quick-navigation-content"
            onClick={() => { if (!isQuickNavigationPinned) setIsQuickNavigationExpanded((expanded) => !expanded); }}
            className="flex min-h-8 min-w-0 flex-1 items-center justify-between gap-2 text-left"
          >
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <List className="h-4 w-4 text-primary" />
              {translate(language, "learning.quickNavigation")}
            </span>
            {isQuickNavigationExpanded
              ? <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
              : <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />}
          </button>
          <button
            type="button"
            aria-label={language === "en" ? (isQuickNavigationPinned ? "Unpin quick navigation" : "Pin quick navigation open") : (isQuickNavigationPinned ? "Открепить быструю навигацию" : "Закрепить быструю навигацию в раскрытом виде")}
            aria-pressed={isQuickNavigationPinned}
            title={language === "en" ? (isQuickNavigationPinned ? "Unpin navigation" : "Keep navigation expanded") : (isQuickNavigationPinned ? "Открепить панель" : "Оставить панель раскрытой")}
            onClick={() => { const nextPinned = !isQuickNavigationPinned; setIsQuickNavigationPinned(nextPinned); if (nextPinned) setIsQuickNavigationExpanded(true); }}
            className={isQuickNavigationPinned ? "rounded-md bg-primary/10 p-1 text-primary transition-colors" : "rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"}
          >
            <Pin className={isQuickNavigationPinned ? "h-3.5 w-3.5 fill-current" : "h-3.5 w-3.5"} />
          </button>
        </div>

        <div id="learning-quick-navigation-content" hidden={!isQuickNavigationExpanded}>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-3 sm:grid-cols-3 xl:grid-cols-5" role="group" aria-label={translate(language, "learning.moduleChoice")}>
          {HANDBOOK_LEARNING_MODULES.map((item, index) => {
            const isActive = index === moduleIndex;
            const itemCompleted = item.lessons.filter((lesson) => completed.has(lesson.id)).length;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "step" : undefined}
                aria-controls="learning-module-content"
                onClick={() => selectModule(index)}
                className={isActive
                  ? "min-w-0 w-full rounded-lg border border-primary bg-primary/10 px-2.5 py-2 text-left text-[11px] font-semibold leading-tight text-primary"
                  : "min-w-0 w-full rounded-lg border border-border px-2.5 py-2 text-left text-[11px] leading-tight text-muted-foreground hover:bg-muted/30"}
              >
                <span className="block">{getModuleTitle(language, item.id, item.title)}</span>
                <span className="mt-0.5 block text-[10px] opacity-80">{itemCompleted}/{item.lessons.length} {translate(language, "learning.studied")}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
          <List className="w-4 h-4 shrink-0 text-muted-foreground" />
          <div className="flex min-w-0 gap-1.5 overflow-x-auto pb-1">
            {module.lessons.map((lesson, index) => {
              const isActive = index === activeIndex;
              const isCompleted = completed.has(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  aria-label={`${language === "en" ? "Go to lesson" : "Перейти к теме"} ${index + 1}: ${getLearningLessonTitle(lesson, language)}`}
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => selectLesson(index)}
                  className={isActive
                    ? "flex min-w-8 h-8 shrink-0 items-center justify-center rounded-full bg-primary px-2 text-xs font-semibold text-primary-foreground"
                    : isCompleted
                      ? "flex min-w-8 h-8 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 px-2 text-xs font-semibold text-primary"
                      : "flex min-w-8 h-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50 px-2 text-xs font-semibold text-muted-foreground hover:border-primary/50 hover:text-foreground"}
                  title={getLearningLessonTitle(lesson, language)}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
          </div>
        </div>
      </nav>

      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <article
        ref={lessonArticleRef}
        id="learning-module-content"
        data-active-lesson-id={activeLesson?.id ?? module.id}
        className="bg-card border border-border rounded-xl p-4 scroll-mt-24"
      >
        {activeLesson ? (
          <>
            <div className="mb-3">
              <div className="text-xs text-muted-foreground mb-1">
                {translate(language, "learning.lesson")} {activeIndex + 1} {translate(language, "learning.of")} {module.lessons.length}
              </div>
              <h3 className="text-lg font-semibold text-foreground">{getLearningLessonTitle(activeLesson, language)}</h3>
            </div>
            <div className="mt-3">
              <MarkdownView content={getLearningLessonContent(activeLesson, language)} compact extraCompactLists={activeLesson.id === "m1-01"} />
            </div>
            <div className="mt-4">
              <LearningInfographic mode="lesson" lesson={activeLesson} />
            </div>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{translate(language, "learning.noMaterials")}</p>
        )}

        <div className="flex flex-wrap justify-between gap-2 pt-4 mt-4 border-t border-border">
          <button
            type="button"
            onClick={goPrevious}
            disabled={isFirstLesson}
            aria-label={translate(language, "learning.goPrevious")}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" /> {translate(language, "learning.previous")}
          </button>

          <button
            type="button"
            onClick={markCompleted}
            disabled={!activeLesson}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs"
          >
            <Check className="w-4 h-4" />
            {activeLesson && completed.has(activeLesson.id) ? translate(language, "learning.studiedLabel") : translate(language, "learning.markStudied")}
          </button>

          <button
            type="button"
            onClick={goNext}
            disabled={isLastLesson}
            aria-label={moduleIndex < HANDBOOK_LEARNING_MODULES.length - 1 && (module.lessons.length === 0 || activeIndex === module.lessons.length - 1)
              ? translate(language, "learning.goNextModule")
              : translate(language, "learning.goNextTopic")}
            className="flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-3 py-2 text-xs disabled:opacity-40"
          >
            {(module.lessons.length === 0 || activeIndex === module.lessons.length - 1) && !isLastLesson ? translate(language, "learning.nextModule") : translate(language, "learning.nextTopic")}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </article>
    </div>
  );
}
