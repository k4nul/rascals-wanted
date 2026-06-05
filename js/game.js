/**
 * @typedef {Object} RascalsAssetPaths
 * @property {string} player_run_01_image
 * @property {string} player_run_02_image
 * @property {string} player_jump_image
 * @property {string} player_duck_01_image
 * @property {string} player_duck_02_image
 * @property {string} player_crash_image
 * @property {string} background_image
 * @property {string} ground_image
 * @property {string} obstacle_trash_bag_image
 * @property {string} obstacle_cctv_image
 * @property {string} game_over_image
 */

/**
 * @typedef {Object} AnimationConfig
 * @property {string[]} image_keys
 * @property {number} ms_per_frame
 */

/**
 * @typedef {Object} ObstacleConfig
 * @property {string} type_key
 * @property {string[]} image_keys
 * @property {number} width
 * @property {number} height
 * @property {number} y_offset
 * @property {number} min_gap
 * @property {number} speed_offset
 * @property {number} ms_per_frame
 */

/**
 * @typedef {Object} CollisionBox
 * @property {number} x
 * @property {number} y
 * @property {number} width
 * @property {number} height
 */

const rascals_asset_paths = Object.freeze({
  player_run_01_image: './images/game/player_motion/player_run_01.png',
  player_run_02_image: './images/game/player_motion/player_run_02.png',
  player_jump_image: './images/game/player_motion/player_jump.png',
  player_duck_01_image: './images/game/player_motion/player_duck_01.png',
  player_duck_02_image: './images/game/player_motion/player_duck_02.png',
  player_crash_image: './images/game/player_motion/player_crash.png',
  background_image: './images/game/background.png',
  ground_image: './images/game/ground.png',
  obstacle_low_trash_bag_image: './images/game/trash_bag_01.png',
  obstacle_high_trash_bag_image: './images/game/trash_bag_02.png',
  obstacle_low_cctv_image: './images/game/cctv.png',
  obstacle_high_cctv_image: './images/game/cctv.png',
  game_over_image: './images/game/game_over.png',
  graffiti_black_arrow: './images/game/graffiti/graffiti_3_black_arrow_07.png',
  graffiti_black_drip: './images/game/graffiti/graffiti_3_black_drip_01.png',
  graffiti_black_speckles: './images/game/graffiti/graffiti_3_black_speckles_08.png',
  graffiti_black_splatter: './images/game/graffiti/graffiti_3_black_splatter_05.png',
  graffiti_blue_arrow: './images/game/graffiti/graffiti_3_blue_arrow_10.png',
  graffiti_green_smile: './images/game/graffiti/graffiti_3_green_smile_03.png',
  graffiti_halftone: './images/game/graffiti/graffiti_3_halftone_11.png',
  graffiti_pink_cross: './images/game/graffiti/graffiti_3_pink_cross_09.png',
  graffiti_pink_splatter: './images/game/graffiti/graffiti_3_pink_splatter_02.png',
  graffiti_purple_cross: './images/game/graffiti/graffiti_3_purple_cross_06.png',
  graffiti_purple_crown: './images/game/graffiti/graffiti_3_purple_crown_04.png',
  graffiti_1: './images/game/graffiti_1.png',
  graffiti_2: './images/game/graffiti_2.png',
  enemy_motion_02: './images/game/enemy_motion/enemy_motion_02.png',
  enemy_motion_03: './images/game/enemy_motion/enemy_motion_03.png',
  enemy_motion_04: './images/game/enemy_motion/enemy_motion_04.png',
  wall_crack: './images/game/wall_elements/wall_crack_06.png',
  wall_panel: './images/game/wall_elements/wall_panel_03.png',
  wall_pipe: './images/game/wall_elements/wall_pipe_01.png',
  wall_poster: './images/game/wall_elements/wall_poster_04.png',
  wall_stain: './images/game/wall_elements/wall_stain_07.png',
  wall_sticker: './images/game/wall_elements/wall_sticker_05.png',
  wall_vent: './images/game/wall_elements/wall_vent_02.png',
});

const rascals_game_config = Object.freeze({
  canvas_width: 800,
  canvas_height: 200,
  ground_y: 170,
  initial_speed: 6,
  max_speed: 13,
  acceleration: 0.00045,
  gravity: 0.65,
  jump_velocity: -12,
  player_x: 80,
  player_width: 52,
  player_height: 65,
  duck_width: 64,
  duck_height: 60,
  score_multiplier: 0.025,
});

// 합격 기준 점수
const PASS_SCORE = 150;

const rascals_player_animations = Object.freeze({
  running: Object.freeze({
    image_keys: Object.freeze(['player_run_01_image', 'player_run_02_image']),
    ms_per_frame: 1000 / 12,
  }),
  jumping: Object.freeze({
    image_keys: Object.freeze(['player_jump_image']),
    ms_per_frame: 1000 / 60,
  }),
  ducking: Object.freeze({
    image_keys: Object.freeze(['player_duck_01_image', 'player_duck_02_image']),
    ms_per_frame: 1000 / 8,
  }),
  crashed: Object.freeze({
    image_keys: Object.freeze(['player_crash_image']),
    ms_per_frame: 1000 / 60,
  }),
});

const rascals_obstacle_configs = Object.freeze([
  Object.freeze({
    type_key: 'low_trash_bag',
    image_keys: Object.freeze(['obstacle_low_trash_bag_image']),
    width: 42,
    height: 42,
    y_offset: 0,
    min_gap: 140,
    speed_offset: 0,
    ms_per_frame: 1000 / 60,
  }),
  Object.freeze({
    type_key: 'high_trash_bag',
    image_keys: Object.freeze(['obstacle_high_trash_bag_image']),
    width: 60,
    height: 60,
    y_offset: 0,
    min_gap: 140,
    speed_offset: 0,
    ms_per_frame: 1000 / 60,
  }),
  Object.freeze({
    type_key: 'low_cctv',
    image_keys: Object.freeze(['obstacle_low_cctv_image']),
    width: 48,
    height: 54,
    y_offset: -20,
    min_gap: 170,
    speed_offset: 0,
    ms_per_frame: 1000 / 60,
  }),
  Object.freeze({
    type_key: 'high_cctv',
    image_keys: Object.freeze(['obstacle_high_cctv_image']),
    width: 48,
    height: 54,
    y_offset: -45,
    min_gap: 170,
    speed_offset: 0,
    ms_per_frame: 1000 / 60,
  }),  
]);

/**
 * @param {string} canvas_id
 * @param {RascalsAssetPaths} asset_paths
 * @returns {Promise<RascalsRunner>}
 */
async function create_rascals_game(canvas_id, asset_paths = rascals_asset_paths) {
  // TODO: canvas_id로 canvas를 찾고 이미지를 미리 로드한 뒤 RascalsRunner를 초기화한다. 반환값: 초기화된 RascalsRunner 인스턴스를 담은 Promise.
  const canvas = find_canvas_by_id(canvas_id);
  const loaded_images = await load_all_images(asset_paths);
  const runner = create_rascals_runner(canvas, loaded_images);
  runner.init();
  return runner;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {Object.<string, HTMLImageElement>} loaded_images
 * @returns {RascalsRunner}
 */
function create_rascals_runner(canvas, loaded_images) {
  // TODO: canvas와 로드된 이미지 객체로 RascalsRunner를 생성한다. 반환값: RascalsRunner 인스턴스.
  return new RascalsRunner(canvas, loaded_images);
}

/**
 * @param {string} canvas_id
 * @returns {HTMLCanvasElement}
 */
function find_canvas_by_id(canvas_id) {
  // TODO: canvas_id에 해당하는 canvas 요소를 찾고 유효성을 검사한다. 반환값: HTMLCanvasElement.
  const canvas = document.getElementById(canvas_id);
  if (!canvas) throw new Error(`Canvas with id "${canvas_id}" not found`);
  if (!(canvas instanceof HTMLCanvasElement)) throw new Error(`Element "${canvas_id}" is not a canvas`);
  return canvas;
}

/**
 * @param {RascalsAssetPaths} asset_paths
 * @returns {Promise<Object.<string, HTMLImageElement>>}
 */
async function load_all_images(asset_paths) {
  // TODO: asset_paths의 모든 이미지를 병렬로 미리 로드한다. 반환값: 이미지 키와 HTMLImageElement를 담은 Promise.
  const entries = Object.entries(asset_paths);
  const results = await Promise.all(
    entries.map(([key, path]) =>
      load_single_image(path).then(img => [key, img])
    )
  );
  return Object.fromEntries(results);
}

/**
 * @param {string} image_path
 * @returns {Promise<HTMLImageElement>}
 */
function load_single_image(image_path) {
  // TODO: image_path의 이미지를 한 번만 로드한다. 반환값: 로드 완료된 HTMLImageElement를 담은 Promise.
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      // 이미지 로드 실패 시 빈 이미지로 대체
      console.warn(`Failed to load image: ${image_path}`);
      resolve(img);
    };
    img.src = image_path;
  });
}

class FrameFileAnimator {
  /**
   * @param {AnimationConfig} animation_config
   * @returns {void}
   */
  constructor(animation_config) {
    // TODO: 이미지 키 배열과 프레임 전환 시간을 저장하고 현재 프레임 상태를 초기화한다. 반환값 없음.
    this.animation_config = animation_config;
    this.current_frame_index = 0;
    this.elapsed_ms = 0;
  }

  /**
   * @param {number} delta_ms
   * @returns {void}
   */
  update(delta_ms) {
    // TODO: delta_ms를 누적해 ms_per_frame이 지나면 다음 이미지 키로 이동한다. 반환값 없음.
    this.elapsed_ms += delta_ms;
    if (this.elapsed_ms >= this.animation_config.ms_per_frame) {
      this.elapsed_ms -= this.animation_config.ms_per_frame;
      this.current_frame_index =
        (this.current_frame_index + 1) % this.animation_config.image_keys.length;
    }
  }

  /**
   * @param {AnimationConfig} animation_config
   * @returns {void}
   */
  change_animation(animation_config) {
    // TODO: 현재 애니메이션 설정을 교체하고 프레임 진행 상태를 초기화한다. 반환값 없음.
    if (this.animation_config === animation_config) return;
    this.animation_config = animation_config;
    this.current_frame_index = 0;
    this.elapsed_ms = 0;
  }

  /**
   * @returns {string}
   */
  get_current_image_key() {
    // TODO: 현재 프레임 인덱스에 해당하는 이미지 키를 가져온다. 반환값: 이미지 키 문자열.
    return this.animation_config.image_keys[this.current_frame_index];
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 현재 프레임 인덱스와 누적 시간을 초기값으로 되돌린다. 반환값 없음.
    this.current_frame_index = 0;
    this.elapsed_ms = 0;
  }
}

class RascalsRunner {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {Object.<string, HTMLImageElement>} loaded_images
   * @returns {void}
   */
  constructor(canvas, loaded_images) {
    // TODO: 게임에 필요한 객체를 생성하고 실행 상태 값을 초기화한다. 반환값 없음.
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.loaded_images = loaded_images;
    this.player = new RascalPlayer(loaded_images);
    this.enemy = new Enemy(loaded_images);
    this.stage = new RascalsStage(loaded_images);
    this.distance_meter = new DistanceMeter();
    this.game_over_panel = new GameOverPanel(loaded_images);
    this.current_speed = rascals_game_config.initial_speed;
    this.distance_ran = 0;
    this.last_time_ms = 0;
    this.is_running = false;
    this.is_game_over = false;
    this.is_paused = false;
  }

  /**
   * @returns {void}
   */
  init() {
    // TODO: 입력 이벤트를 바인딩하고 초기 화면을 그린다. 반환값 없음.
    this.bind_input_events();
    this.draw_game_screen();
  }

  /**
   * @returns {void}
   */
  bind_input_events() {
    // TODO: 키보드와 포인터 이벤트를 게임 조작 함수에 연결한다. 반환값 없음.
    this._on_key_down = (e) => this.handle_key_down(e);
    this._on_key_up = (e) => this.handle_key_up(e);
    this._on_pointer_down = (e) => this.handle_pointer_down(e);
    this._on_pointer_up = (e) => this.handle_pointer_up(e);

    document.addEventListener('keydown', this._on_key_down);
    document.addEventListener('keyup', this._on_key_up);
    this.canvas.addEventListener('pointerdown', this._on_pointer_down);
    this.canvas.addEventListener('pointerup', this._on_pointer_up);

    this.bind_mobile_button_events();
  }

  /**
   * @returns {void}
   */
  bind_mobile_button_events() {
    // TODO: 모바일 점프/숙이기 버튼 이벤트를 연결한다. 반환값 없음.

    const jump_btn = document.getElementById('mobile-jump-btn');
    const duck_btn = document.getElementById('mobile-duck-btn');
    const start_btn = document.getElementById('mobile-start-btn');

    [jump_btn, duck_btn, start_btn].forEach((btn) => {
      if (!btn) return;

      btn.addEventListener('contextmenu', (event) => {
        event.preventDefault();
        event.stopPropagation();
      });
    });

    if (start_btn) {
      start_btn.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!this.is_running && !this.is_game_over) {
          this.start_game();
        }
      });
    }

    if (jump_btn) {
      jump_btn.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        event.stopPropagation();

        // TODO: 점프 버튼 입력 시 게임 시작, 재시작 또는 점프를 처리한다.
        jump_btn.classList.add('pressed');

        if (!this.is_running && !this.is_game_over) {
          this.start_game();
        } else if (this.is_game_over) {
          this.restart_game();
        } else {
          this.player.start_jump();
        }
      });

      jump_btn.addEventListener('pointerup', (event) => {
        event.preventDefault();
        event.stopPropagation();

        // TODO: 점프 버튼 입력 해제 시 점프 유지 상태를 종료한다.
        jump_btn.classList.remove('pressed');
        this.player.end_jump();
      });

      jump_btn.addEventListener('pointercancel', (event) => {
        event.preventDefault();
        event.stopPropagation();
        jump_btn.classList.remove('pressed');
        this.player.end_jump();
      });
    }

    if (duck_btn) {
      duck_btn.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        event.stopPropagation();

        // TODO: 숙이기 버튼 입력 시 플레이어를 숙이기 상태로 전환한다.
        duck_btn.classList.add('pressed');

        if (this.is_running && !this.is_game_over) {
          this.player.set_ducking(true);
        }
      });

      duck_btn.addEventListener('pointerup', (event) => {
        event.preventDefault();
        event.stopPropagation();

        // TODO: 숙이기 버튼 입력 해제 시 숙이기 상태를 종료한다.
        duck_btn.classList.remove('pressed');
        this.player.set_ducking(false);
      });

      duck_btn.addEventListener('pointerleave', (event) => {
        event.preventDefault();
        event.stopPropagation();

        // TODO: 버튼 영역을 벗어나면 숙이기 상태를 종료한다.
        duck_btn.classList.remove('pressed');
        this.player.set_ducking(false);
      });

      duck_btn.addEventListener('pointercancel', (event) => {
        event.preventDefault();
        event.stopPropagation();

        // TODO: 포인터 입력이 취소되면 숙이기 상태를 종료한다.
        duck_btn.classList.remove('pressed');
        this.player.set_ducking(false);
      });
    }
  }

  /**
   * @returns {void}
   */
  start_game() {
    // TODO: 게임 실행 상태를 켜고 requestAnimationFrame 루프를 시작한다. 반환값 없음.
    if (this.is_running) return;
    this.is_running = true;
    this.is_game_over = false;
    this.last_time_ms = performance.now();

    // start-screen 숨기기
    const start_screen = document.getElementById('start-screen');
    if (start_screen) start_screen.style.display = 'none';

    this._raf_id = requestAnimationFrame((t) => this.run_game_loop(t));
  }

  /**
   * @returns {void}
   */
  restart_game() {
    // TODO: 플레이어, 배경, 장애물, 점수, 속도를 초기화하고 게임을 다시 시작한다. 반환값 없음.
    if (this._raf_id) cancelAnimationFrame(this._raf_id);

    this.player.reset();
    this.enemy.reset();
    this.stage.reset();
    this.distance_meter.reset();
    this.game_over_panel.hide();

    this.hide_game_result();

    this.current_speed = rascals_game_config.initial_speed;
    this.distance_ran = 0;
    this.is_game_over = false;
    this.is_running = true;
    this.last_time_ms = performance.now();

    this._raf_id = requestAnimationFrame((t) => this.run_game_loop(t));
  }

  /**
   * @param {number} current_time_ms
   * @returns {void}
   */
  run_game_loop(current_time_ms) {
    // TODO: 현재 시간으로 delta_ms를 계산하고 업데이트와 렌더링을 한 번 수행한다. 반환값 없음.
    if (!this.is_running) return;

    const delta_ms = Math.min(current_time_ms - this.last_time_ms, 50);
    this.last_time_ms = current_time_ms;

    if (!this.is_game_over && !this.is_paused) {
      this.update_game_state(delta_ms);
    }

    this.draw_game_screen();

    if (!this.is_game_over) {
      this._raf_id = requestAnimationFrame((t) => this.run_game_loop(t));
    }
  }

  /**
   * @param {number} delta_ms
   * @returns {void}
   */
  update_game_state(delta_ms) {
    // TODO: 플레이어, 스테이지, 점수, 속도, 충돌 상태를 갱신한다. 반환값 없음.
    this.update_speed(delta_ms);
    this.update_distance(delta_ms);
    this.player.update(delta_ms);
    this.enemy.update(delta_ms);
    this.stage.update(delta_ms, this.current_speed, this.distance_ran);

    if (this.has_player_collision()) {
      this.handle_game_over();
    }
  }

  /**
   * @returns {void}
   */
  draw_game_screen() {
    // TODO: canvas를 지우고 배경, 장애물, 플레이어, 점수, 게임오버 UI를 순서대로 그린다. 반환값 없음.
    this.clear_canvas();
    this.stage.draw(this.ctx);
    this.enemy.draw(this.ctx);
    this.player.draw(this.ctx);
    this.game_over_panel.draw(this.ctx);
  }

  /**
   * @returns {void}
   */
  clear_canvas() {
    // TODO: canvas 전체 영역을 지운다. 반환값 없음.
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /**
   * @param {number} delta_ms
   * @returns {void}
   */
  update_speed(delta_ms) {
    // TODO: delta_ms 기준으로 현재 속도를 증가시키되 최대 속도를 넘지 않게 한다. 반환값 없음.
    this.current_speed = Math.min(
      this.current_speed + rascals_game_config.acceleration * delta_ms,
      rascals_game_config.max_speed
    );
  }

  /**
   * @param {number} delta_ms
   * @returns {void}
   */
  update_distance(delta_ms) {
    // TODO: 현재 속도와 delta_ms로 이동 거리를 계산하고 점수판에 반영한다. 반환값 없음.
    this.distance_ran += this.current_speed * delta_ms * 0.1;
    const score = Math.floor(this.distance_ran * rascals_game_config.score_multiplier);
    this.distance_meter.update(score);

    // DOM 점수판 업데이트
    const score_el = document.getElementById('score-display');
    const high_el = document.getElementById('high-score-display');
    if (score_el) score_el.textContent = String(score).padStart(4, '0');
    if (high_el) high_el.textContent = String(this.distance_meter.high_score).padStart(4, '0');
  }

  /**
   * @returns {boolean}
   */
  has_player_collision() {
    // TODO: 플레이어 충돌 박스와 첫 번째 장애물 충돌 박스를 비교한다. 반환값: 충돌 여부.
    const first_obstacle = this.stage.get_first_obstacle();
    if (!first_obstacle) return false;
    return CollisionUtils.has_player_obstacle_collision(this.player, first_obstacle);
  }

  /**
   * @returns {void}
   */
  handle_game_over() {
    // TODO: 게임오버 상태로 전환하고 플레이어 충돌 이미지와 게임오버 UI를 표시한 뒤 결과 모달을 출력한다. 반환값 없음.
    this.is_game_over = true;
    this.is_running = false;
    this.player.set_crashed();
    this.game_over_panel.show();
    this.draw_game_screen();

    setTimeout(() => {
      this.show_game_result();
    }, 300);
  }

  /**
   * @param {KeyboardEvent} event
   * @returns {void}
   */
  handle_key_down(event) {
    // TODO: Space, ArrowUp, ArrowDown, R 입력을 현재 게임 상태에 맞게 처리한다. 반환값 없음.
    if (event.code === 'Space' || event.code === 'ArrowUp') {
      event.preventDefault();
      if (!this.is_running && !this.is_game_over) {
        this.start_game();
      } else if (this.is_game_over) {
        this.restart_game();
      } else {
        this.player.start_jump();
      }
    }

    if (event.code === 'ArrowDown') {
      event.preventDefault();
      if (this.is_running && !this.is_game_over) {
        this.player.set_ducking(true);
      }
    }

    if (event.code === 'KeyR') {
      if (this.is_game_over) this.restart_game();
    }
  }

  /**
   * @param {KeyboardEvent} event
   * @returns {void}
   */
  handle_key_up(event) {
    // TODO: 키 입력 해제 시 점프 유지나 숙이기 상태를 해제한다. 반환값 없음.
    if (event.code === 'ArrowDown') {
      this.player.set_ducking(false);
    }
    if (event.code === 'Space' || event.code === 'ArrowUp') {
      this.player.end_jump();
    }
  }

  /**
   * @param {PointerEvent} event
   * @returns {void}
   */
  handle_pointer_down(event) {
    // TODO: 모바일 터치나 마우스 클릭으로 시작, 점프, 재시작을 처리한다. 반환값 없음.
    event.preventDefault();
    if (!this.is_running && !this.is_game_over) {
      this.start_game();
    } else if (this.is_game_over) {
      this.restart_game();
    } else {
      this.player.start_jump();
    }
  }

  /**
   * 게임 종료 후 최종 점수에 따라
   * 결과 모달을 표시하고 점수 구간별 메시지와 버튼을 설정한다.
   * 합격 시 지원하기 버튼을 표시하고,
   * 그 외 구간은 다시 훈련하기 버튼을 표시한다.
   * @returns {void}
   */
  show_game_result() {
    const result_modal = document.getElementById('game-result-modal');
    const apply_btn = document.getElementById('apply-btn');
    const retry_btn = document.getElementById('retry-btn');
    const result_message = document.getElementById('game-result-message');

    const final_score = this.distance_meter.score;

    if (result_modal) {
      result_modal.style.display = 'flex';
    }

    if (final_score >= PASS_SCORE) {
      if (result_message) {
        result_message.textContent =
          `훌륭합니다.\n당신은 정식 테스트 지원 자격을 획득했습니다.`;
      }

      if (apply_btn) apply_btn.style.display = 'inline-flex';
      if (retry_btn) retry_btn.style.display = 'none';
    } else if (final_score >= PASS_SCORE / 2) {
      if (result_message) {
        result_message.textContent =
          `잠재력은 보입니다.\n조금 더 훈련이 필요합니다.`;
      }

      if (apply_btn) apply_btn.style.display = 'none';
      if (retry_btn) retry_btn.style.display = 'inline-flex';
    } else {
      if (result_message) {
          result_message.textContent =
              `이 정도 실력으로는\n아직 조직의 문턱도 넘지 못합니다.`;
      }

      if (apply_btn) apply_btn.style.display = 'none';
      if (retry_btn) retry_btn.style.display = 'inline-flex';
    }
  }

  /**
   * 결과 모달을 숨기고
   * 메시지와 버튼 상태를 초기화한다.
   * 게임 재시작 시 사용된다.
   * @returns {void}
   */
  hide_game_result() {
    const result_modal = document.getElementById('game-result-modal');
    const apply_btn = document.getElementById('apply-btn');
    const retry_btn = document.getElementById('retry-btn');
    const result_message = document.getElementById('game-result-message');

    if (result_modal) {
      result_modal.style.display = 'none';
    }

    if (result_message) result_message.textContent = '';

    if (apply_btn) apply_btn.style.display = 'none';
    if (retry_btn) retry_btn.style.display = 'none';
  }

  /**
   * @param {PointerEvent} event
   * @returns {void}
   */
  handle_pointer_up(event) {
    // TODO: 포인터 입력이 끝나면 필요한 입력 상태를 해제한다. 반환값 없음.
    this.player.end_jump();
  }
}

class Enemy {
  constructor(loaded_images) {
    this.loaded_images = loaded_images;
    this.width = 52;
    this.height = 65;
    this.x = -this.width;
    this.y = rascals_game_config.ground_y - this.height + 15;
    this.target_x = rascals_game_config.player_x - 75;
    this.frame_animator = new FrameFileAnimator({
      image_keys: ['enemy_motion_02', 'enemy_motion_03', 'enemy_motion_04'],
      ms_per_frame: 1000 / 6,
    });
  }

  update(delta_ms) {
    if (this.x < this.target_x) {
      this.x = Math.min(this.x + 1.5, this.target_x);
    }
    this.frame_animator.update(delta_ms);
  }

  draw(ctx) {
    const img = this.loaded_images[this.frame_animator.get_current_image_key()];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, this.x, this.y, this.width, this.height);
    }
  }

  reset() {
    this.x = -this.width;
    this.frame_animator.reset();
  }
}

class RascalPlayer {
  /**
   * @param {Object.<string, HTMLImageElement>} loaded_images
   * @returns {void}
   */
  constructor(loaded_images) {
    // TODO: 플레이어 위치, 크기, 점프 상태, 애니메이터를 초기화한다. 반환값 없음.
    this.loaded_images = loaded_images;
    this.x = rascals_game_config.player_x;
    this.y = rascals_game_config.ground_y - rascals_game_config.player_height + 15;
    this.width = rascals_game_config.player_width;
    this.height = rascals_game_config.player_height;
    this.ground_y = rascals_game_config.ground_y + 15;
    this.jump_velocity = 0;
    this.is_jumping = false;
    this.is_ducking = false;
    this.is_crashed = false;
    this.current_state = 'running';
    this.frame_animator = new FrameFileAnimator(rascals_player_animations.running);
  }

  /**
   * @param {number} delta_ms
   * @returns {void}
   */
  update(delta_ms) {
    // TODO: 현재 상태에 맞춰 위치와 이미지 프레임을 갱신한다. 반환값 없음.
    if (this.is_crashed) return;
    this.update_vertical_position(delta_ms);
    this.update_animation_state();
    this.frame_animator.update(delta_ms);
  }

  /**
   * @returns {void}
   */
  start_jump() {
    // TODO: 바닥에 있을 때 점프 속도를 설정하고 점프 상태로 전환한다. 반환값 없음.
    if (!this.is_on_ground() || this.is_crashed) return;
    this.jump_velocity = rascals_game_config.jump_velocity;
    this.is_jumping = true;
    this.is_ducking = false;
  }

  /**
   * @returns {void}
   */
  end_jump() {
    // TODO: 점프 유지 입력을 해제하고 상승 중인 점프 속도를 조정한다. 반환값 없음.
    if (this.is_jumping && this.jump_velocity < 0) {
      this.jump_velocity *= 0.5;
    }
  }

  /**
   * @param {boolean} is_ducking
   * @returns {void}
   */
  set_ducking(is_ducking) {
    // TODO: 숙이기 상태에 따라 플레이어 크기와 애니메이션을 변경한다. 반환값 없음.
    if (this.is_jumping || this.is_crashed) return;
    this.is_ducking = is_ducking;
    if (is_ducking) {
      this.width = rascals_game_config.duck_width;
      this.height = rascals_game_config.duck_height;
      this.y = this.ground_y - this.height;
    } else {
      this.width = rascals_game_config.player_width;
      this.height = rascals_game_config.player_height;
      this.y = this.ground_y - this.height;
    }
  }

  /**
   * @returns {void}
   */
  set_crashed() {
    // TODO: 충돌 상태로 전환하고 crash 이미지를 사용하도록 설정한다. 반환값 없음.
    this.is_crashed = true;
    this.current_state = 'crashed';
    this.y = this.ground_y - this.height + 10;
    this.frame_animator.change_animation(rascals_player_animations.crashed);
  }

  /**
   * @param {number} delta_ms
   * @returns {void}
   */
  update_vertical_position(delta_ms) {
    // TODO: 중력과 점프 속도를 적용해 플레이어 y좌표를 갱신한다. 반환값 없음.
    if (!this.is_on_ground() || this.is_jumping) {
      this.jump_velocity += rascals_game_config.gravity;
      this.y += this.jump_velocity;

      const ground_limit = this.ground_y - this.height;
      if (this.y >= ground_limit) {
        this.y = ground_limit;
        this.jump_velocity = 0;
        this.is_jumping = false;
      }
    }
  }

  /**
   * @returns {void}
   */
  update_animation_state() {
    // TODO: running, jumping, ducking, crashed 중 현재 상태에 맞는 애니메이션을 선택한다. 반환값 없음.
    if (this.is_crashed) {
      this.current_state = 'crashed';
    } else if (this.is_jumping) {
      this.current_state = 'jumping';
    } else if (this.is_ducking) {
      this.current_state = 'ducking';
    } else {
      this.current_state = 'running';
    }
    this.frame_animator.change_animation(rascals_player_animations[this.current_state]);
  }

  /**
   * @returns {string}
   */
  get_current_image_key() {
    // TODO: 현재 플레이어 상태와 프레임 인덱스에 맞는 이미지 키를 가져온다. 반환값: 이미지 키 문자열.
    return this.frame_animator.get_current_image_key();
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: 현재 이미지 키에 해당하는 이미지를 플레이어 좌표에 그린다. 반환값 없음.
    const image_key = this.get_current_image_key();
    const img = this.loaded_images[image_key];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, this.x, this.y, this.width, this.height);
    } else {
      // 이미지 없을 때 fallback 사각형
      ctx.fillStyle = '#ff2d78';
      ctx.fillRect(this.x, this.y, this.width, this.height);
    }
  }

  /**
   * @returns {CollisionBox}
   */
  get_collision_box() {
    // TODO: 현재 자세에 맞는 충돌 판정용 사각형을 계산한다. 반환값: CollisionBox 객체.
    const padding_x = Math.floor(this.width * 0.15);
    const padding_top = Math.floor(this.height * 0.1);
    const padding_bottom = Math.floor(this.height * 0.05);
    return {
      x: this.x + padding_x,
      y: this.y + padding_top,
      width: this.width - padding_x * 2,
      height: this.height - padding_top - padding_bottom,
    };
  }

  /**
   * @returns {boolean}
   */
  is_on_ground() {
    // TODO: 플레이어가 바닥에 닿아 있는지 검사한다. 반환값: 바닥 접촉 여부.
    return this.y >= this.ground_y - this.height;
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 위치, 점프, 숙이기, 충돌, 애니메이션 상태를 초기값으로 되돌린다. 반환값 없음.
    this.x = rascals_game_config.player_x;
    this.width = rascals_game_config.player_width;
    this.height = rascals_game_config.player_height;
    this.y = this.ground_y - this.height;
    this.jump_velocity = 0;
    this.is_jumping = false;
    this.is_ducking = false;
    this.is_crashed = false;
    this.current_state = 'running';
    this.frame_animator = new FrameFileAnimator(rascals_player_animations.running);
  }
}

class RascalsStage {
  /**
   * @param {Object.<string, HTMLImageElement>} loaded_images
   * @returns {void}
   */
  constructor(loaded_images) {
    // TODO: 배경, 지면, 장애물 배열, 장애물 생성 상태를 초기화한다. 반환값 없음.
    this.loaded_images = loaded_images;
    this.background_layer = new BackgroundLayer(loaded_images);
    this.graffiti_layer = new GraffitiLayer(loaded_images);
    this.wall_elements_layer = new WallElementsLayer(loaded_images);
    this.ground_layer = new GroundLayer(loaded_images);
    this.obstacles = [];
    this.obstacle_timer_ms = 0;
  }

  /**
   * @param {number} delta_ms
   * @param {number} speed
   * @param {number} distance
   * @returns {void}
   */
  update(delta_ms, speed, distance) {
    // TODO: 배경, 지면, 장애물 이동과 새 장애물 생성을 처리한다. 반환값 없음.
    this.background_layer.update(delta_ms, speed);
    this.graffiti_layer.update(delta_ms, speed);
    this.wall_elements_layer.update(delta_ms, speed);
    this.ground_layer.update(delta_ms, speed);
    this.update_obstacles(delta_ms, speed);
    this.add_obstacle_if_needed(speed, distance);
    this.remove_off_screen_obstacles();
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: 배경, 지면, 장애물을 순서대로 그린다. 반환값 없음.
    this.background_layer.draw(ctx);
    this.graffiti_layer.draw(ctx);
    this.wall_elements_layer.draw(ctx);
    this.ground_layer.draw(ctx);
    this.obstacles.forEach(o => o.draw(ctx));
  }

  /**
   * @param {number} speed
   * @param {number} distance
   * @returns {void}
   */
  add_obstacle_if_needed(speed, distance) {
    // TODO: 마지막 장애물 간격과 속도를 기준으로 새 장애물을 생성한다. 반환값 없음.
    this.obstacle_timer_ms += speed;

    if (this.obstacle_timer_ms < this._next_obstacle_gap) return;

    // 처음 300거리는 장애물 없음
    if (distance < 300) {
      this.obstacle_timer_ms = 0;
      return;
    }

    const config = this.get_random_obstacle_config();
    const start_x = rascals_game_config.canvas_width + 20;
    this.obstacles.push(new Obstacle(config, this.loaded_images, start_x));

    this.obstacle_timer_ms = 0;
    // 속도에 따라 간격 조정
    const base_gap = config.min_gap;
    this._next_obstacle_gap = base_gap + Math.random() * 200 + (13 - speed) * 30;
  }

  /**
   * @param {number} delta_ms
   * @param {number} speed
   * @returns {void}
   */
  update_obstacles(delta_ms, speed) {
    // TODO: 모든 장애물의 위치와 프레임을 갱신한다. 반환값 없음.
    this.obstacles.forEach(o => o.update(delta_ms, speed));
  }

  /**
   * @returns {void}
   */
  remove_off_screen_obstacles() {
    // TODO: 화면 밖으로 나간 장애물을 obstacles 배열에서 제거한다. 반환값 없음.
    this.obstacles = this.obstacles.filter(o => !o.is_off_screen());
  }

  /**
   * @returns {Obstacle}
   */
  get_first_obstacle() {
    // TODO: 충돌 검사 대상이 되는 가장 앞 장애물을 가져온다. 반환값: Obstacle 인스턴스.
    return this.obstacles.length > 0 ? this.obstacles[0] : null;
  }

  /**
   * @returns {ObstacleConfig}
   */
  get_random_obstacle_config() {
    // TODO: 현재 난이도에 사용할 장애물 설정을 선택한다. 반환값: ObstacleConfig 객체.
    const idx = Math.floor(Math.random() * rascals_obstacle_configs.length);
    return rascals_obstacle_configs[idx];
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 배경, 지면, 장애물 배열과 생성 타이머를 초기화한다. 반환값 없음.
    this.background_layer.reset();
    this.graffiti_layer.reset();
    this.wall_elements_layer.reset();
    this.ground_layer.reset();
    this.obstacles = [];
    this.obstacle_timer_ms = 0;
    this._next_obstacle_gap = 800;
  }
}

class GraffitiLayer {
  constructor(loaded_images) {
    this.loaded_images = loaded_images;
    this.image_keys = [
      'graffiti_black_arrow', 'graffiti_black_drip', 'graffiti_black_speckles',
      'graffiti_black_splatter', 'graffiti_blue_arrow', 'graffiti_green_smile',
      'graffiti_halftone', 'graffiti_pink_cross', 'graffiti_pink_splatter',
      'graffiti_purple_cross', 'graffiti_purple_crown',
      'graffiti_1', 'graffiti_2',
    ];
    this.items = this._spawn_initial_items();
  }

  _make_item(x) {
    const image_key = this.image_keys[Math.floor(Math.random() * this.image_keys.length)];
    const base_size = 55 + Math.floor(Math.random() * 35);
    const size = (image_key === 'graffiti_1' || image_key === 'graffiti_2')
      ? Math.floor(base_size * 2)
      : base_size;
    const is_large = image_key === 'graffiti_1' || image_key === 'graffiti_2';
    const y = is_large
      ? Math.max(0, Math.floor((rascals_game_config.ground_y - size) / 2))
      : 8 + Math.floor(Math.random() * 85);
    return { image_key, x, y, width: size, height: size };
  }

  _spawn_initial_items() {
    const items = [];
    const count = 7;
    const spread = 1800;
    for (let i = 0; i < count; i++) {
      items.push(this._make_item((i / count) * spread + Math.random() * 60));
    }
    return items;
  }

  update(delta_ms, speed) {
    const scroll_speed = speed * 0.3;
    this.items.forEach(item => { item.x -= scroll_speed; });
    this.items.forEach(item => {
      if (item.x + item.width < 0) {
        const rightmost_x = Math.max(...this.items.map(i => i.x));
        const fresh = this._make_item(rightmost_x + 180 + Math.random() * 220);
        Object.assign(item, fresh);
      }
    });
  }

  draw(ctx) {
    this.items.forEach(item => {
      const img = this.loaded_images[item.image_key];
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, item.x, item.y, item.width, item.height);
      }
    });
  }

  reset() {
    this.items = this._spawn_initial_items();
  }
}

class WallElementsLayer {
  constructor(loaded_images) {
    this.loaded_images = loaded_images;
    this.image_keys = [
      'wall_crack', 'wall_panel', 'wall_poster',
      'wall_stain', 'wall_sticker', 'wall_vent',
    ];
    this.items = this._spawn_initial_items();
  }

  _make_item(x) {
    const size = 45 + Math.floor(Math.random() * 40);
    return {
      image_key: this.image_keys[Math.floor(Math.random() * this.image_keys.length)],
      x,
      y: 8 + Math.floor(Math.random() * 85),
      width: size,
      height: size,
    };
  }

  _spawn_initial_items() {
    const items = [];
    const count = 6;
    const spread = 1800;
    for (let i = 0; i < count; i++) {
      items.push(this._make_item((i / count) * spread + Math.random() * 60));
    }
    return items;
  }

  update(delta_ms, speed) {
    const scroll_speed = speed * 0.3;
    this.items.forEach(item => { item.x -= scroll_speed; });
    this.items.forEach(item => {
      if (item.x + item.width < 0) {
        const rightmost_x = Math.max(...this.items.map(i => i.x));
        const fresh = this._make_item(rightmost_x + 180 + Math.random() * 220);
        Object.assign(item, fresh);
      }
    });
  }

  draw(ctx) {
    this.items.forEach(item => {
      const img = this.loaded_images[item.image_key];
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, item.x, item.y, item.width, item.height);
      }
    });
  }

  reset() {
    this.items = this._spawn_initial_items();
  }
}

class BackgroundLayer {
  /**
   * @param {Object.<string, HTMLImageElement>} loaded_images
   * @returns {void}
   */
  constructor(loaded_images) {
    // TODO: 배경 이미지와 스크롤 위치를 초기화한다. 반환값 없음.
    this.loaded_images = loaded_images;
    this.x = 0;
  }

  /**
   * @param {number} delta_ms
   * @param {number} speed
   * @returns {void}
   */
  update(delta_ms, speed) {
    // TODO: 배경이 천천히 반복 스크롤되도록 x좌표를 갱신한다. 반환값 없음.
    // 배경은 메인 속도의 30%로 스크롤
    this.x -= speed * 0.3;
    const img = this.loaded_images['background_image'];
    if (img && img.naturalWidth > 0) {
      if (this.x <= -img.naturalWidth) {
        this.x += img.naturalWidth;
      }
    } else {
      if (this.x <= -rascals_game_config.canvas_width) {
        this.x += rascals_game_config.canvas_width;
      }
    }
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: background_image를 canvas 너비에 맞춰 반복해서 그린다. 반환값 없음.
    const img = this.loaded_images['background_image'];
    const cw = rascals_game_config.canvas_width;
    const ch = rascals_game_config.canvas_height;

    if (img && img.complete && img.naturalWidth > 0) {
      const iw = img.naturalWidth;
      let draw_x = this.x % iw;
      if (draw_x > 0) draw_x -= iw;
      while (draw_x < cw) {
        ctx.drawImage(img, draw_x, 0, iw, ch);
        draw_x += iw;
      }
    } else {
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, cw, ch);
    }
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 배경 스크롤 위치를 초기값으로 되돌린다. 반환값 없음.
    this.x = 0;
  }
}

class GroundLayer {
  /**
   * @param {Object.<string, HTMLImageElement>} loaded_images
   * @returns {void}
   */
  constructor(loaded_images) {
    // TODO: 지면 이미지와 반복 스크롤 좌표를 초기화한다. 반환값 없음.
    this.loaded_images = loaded_images;
    this.x = 0;
    this.y = rascals_game_config.ground_y;
  }

  /**
   * @param {number} delta_ms
   * @param {number} speed
   * @returns {void}
   */
  update(delta_ms, speed) {
    // TODO: 속도에 맞춰 지면 이미지를 왼쪽으로 이동시킨다. 반환값 없음.
    this.x -= speed;
    const img = this.loaded_images['ground_image'];
    const tile_width = (img && img.naturalWidth > 0) ? img.naturalWidth : rascals_game_config.canvas_width;
    if (this.x <= -tile_width) {
      this.x += tile_width;
    }
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: ground_image를 끊김 없이 반복해서 그린다. 반환값 없음.
    const img = this.loaded_images['ground_image'];
    const cw = rascals_game_config.canvas_width;
    const ch = rascals_game_config.canvas_height;
    const ground_h = ch - this.y;

    if (img && img.complete && img.naturalWidth > 0) {
      const iw = img.naturalWidth;
      let draw_x = this.x % iw;
      if (draw_x > 0) draw_x -= iw;
      while (draw_x < cw) {
        ctx.drawImage(img, draw_x, this.y, iw, ground_h);
        draw_x += iw;
      }
    } else {
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, this.y, cw, ground_h);
    }
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 지면 스크롤 위치를 초기값으로 되돌린다. 반환값 없음.
    this.x = 0;
  }
}

class Obstacle {
  /**
   * @param {ObstacleConfig} obstacle_config
   * @param {Object.<string, HTMLImageElement>} loaded_images
   * @param {number} start_x
   * @returns {void}
   */
  constructor(obstacle_config, loaded_images, start_x) {
    // TODO: 장애물 설정, 이미지 애니메이터, 위치, 크기를 초기화한다. 반환값 없음.
    this.obstacle_config = obstacle_config;
    this.loaded_images = loaded_images;
    this.x = start_x;
    this.y = rascals_game_config.ground_y - obstacle_config.height + obstacle_config.y_offset + 10;
    this.width = obstacle_config.width;
    this.height = obstacle_config.height;
    this.frame_animator = new FrameFileAnimator({
      image_keys: obstacle_config.image_keys,
      ms_per_frame: obstacle_config.ms_per_frame,
    });
  }

  /**
   * @param {number} delta_ms
   * @param {number} speed
   * @returns {void}
   */
  update(delta_ms, speed) {
    // TODO: 장애물을 왼쪽으로 이동시키고 애니메이션 프레임을 갱신한다. 반환값 없음.
    this.x -= speed + this.obstacle_config.speed_offset;
    this.frame_animator.update(delta_ms);
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: 현재 장애물 이미지 키에 해당하는 이미지를 장애물 좌표에 그린다. 반환값 없음.
    const image_key = this.frame_animator.get_current_image_key();
    const img = this.loaded_images[image_key];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, this.x, this.y, this.width, this.height);
    } else {
      ctx.fillStyle = '#39ff14';
      ctx.fillRect(this.x, this.y, this.width, this.height);
    }
  }

  /**
   * @returns {CollisionBox}
   */
  get_collision_box() {
    // TODO: 장애물의 충돌 판정용 사각형을 계산한다. 반환값: CollisionBox 객체.
    const padding = Math.floor(this.width * 0.1);
    return {
      x: this.x + padding,
      y: this.y + padding,
      width: this.width - padding * 2,
      height: this.height - padding * 2,
    };
  }

  /**
   * @returns {boolean}
   */
  is_off_screen() {
    // TODO: 장애물이 canvas 왼쪽 밖으로 완전히 나갔는지 확인한다. 반환값: 화면 밖 여부.
    return this.x + this.width < 0;
  }
}

class DistanceMeter {
  /**
   * @returns {void}
   */
  constructor() {
    // TODO: 현재 점수, 최고 점수, 표시 상태를 초기화한다. 반환값 없음.
    this.score = 0;
    this.high_score = 0;
  }

  /**
   * @param {number} distance_ran
   * @returns {void}
   */
  update(score) {
    // TODO: 이동 거리를 점수로 변환하고 최고 점수를 갱신한다. 반환값 없음.
    this.score = score;
    if (this.score > this.high_score) {
      this.high_score = this.score;
    }
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: 현재 점수와 최고 점수를 canvas 오른쪽 상단에 그린다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 현재 점수 표시값을 초기화한다. 반환값 없음.
    this.score = 0;
  }
}

class GameOverPanel {
  /**
   * @param {Object.<string, HTMLImageElement>} loaded_images
   * @returns {void}
   */
  constructor(loaded_images) {
    // TODO: 게임오버 이미지와 표시 여부를 초기화한다. 반환값 없음.
    this.loaded_images = loaded_images;
    this.is_visible = false;
  }

  /**
   * @returns {void}
   */
  show() {
    // TODO: 게임오버 패널을 표시 상태로 바꾼다. 반환값 없음.
    this.is_visible = true;
  }

  /**
   * @returns {void}
   */
  hide() {
    // TODO: 게임오버 패널을 숨김 상태로 바꾼다. 반환값 없음.
    this.is_visible = false;
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: 표시 상태일 때 game_over_image를 canvas 중앙에 그린다. 반환값 없음.
    if (!this.is_visible) return;

    const cw = rascals_game_config.canvas_width;
    const ch = rascals_game_config.canvas_height;
    const img = this.loaded_images['game_over_image'];

    if (img && img.complete && img.naturalWidth > 0) {
      const draw_w = img.naturalWidth;
      const draw_h = img.naturalHeight;
      const draw_x = (cw - draw_w) / 2;
      const draw_y = (ch - draw_h) / 2 - 10;
      ctx.drawImage(img, draw_x, draw_y, draw_w, draw_h);
    } else {
      // fallback 텍스트
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(0, 0, cw, ch);
      ctx.fillStyle = '#ff2d78';
      ctx.font = 'bold 36px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GAME OVER', cw / 2, ch / 2 - 10);
      ctx.fillStyle = '#e8e8e8';
      ctx.font = '14px sans-serif';
      ctx.fillText('SPACE 또는 R 로 재시작', cw / 2, ch / 2 + 20);
      ctx.textAlign = 'left';
    }
  }
}

class CollisionUtils {
  /**
   * @param {CollisionBox} first_box
   * @param {CollisionBox} second_box
   * @returns {boolean}
   */
  static has_box_collision(first_box, second_box) {
    // TODO: 두 사각형의 영역이 겹치는지 검사한다. 반환값: 충돌 여부.
    return (
      first_box.x < second_box.x + second_box.width &&
      first_box.x + first_box.width > second_box.x &&
      first_box.y < second_box.y + second_box.height &&
      first_box.y + first_box.height > second_box.y
    );
  }

  /**
   * @param {RascalPlayer} player
   * @param {Obstacle} obstacle
   * @returns {boolean}
   */
  static has_player_obstacle_collision(player, obstacle) {
    // TODO: player와 obstacle의 충돌 박스를 가져와 충돌 여부를 검사한다. 반환값: 충돌 여부.
    const player_box = player.get_collision_box();
    const obstacle_box = obstacle.get_collision_box();
    return CollisionUtils.has_box_collision(player_box, obstacle_box);
  }
}

let runner;

document.addEventListener('DOMContentLoaded', async () => {
  const is_touch_device = window.matchMedia('(pointer: coarse)').matches;

  if (is_touch_device) {
    document.body.classList.add('touch-device');
  }

  runner = await create_rascals_game('rascals-game-canvas');

  document.getElementById('retry-btn')?.addEventListener('click', () => {
    runner.restart_game();
  });
});