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
  player_run_01_image: '../images/game/player_motion/player_run_01.png',
  player_run_02_image: '../images/game/player_motion/player_run_02.png',
  player_jump_image: '../images/game/player_motion/player_jump.png',
  player_duck_01_image: '../images/game/player_motion/player_duck_01.png',
  player_duck_02_image: '../images/game/player_motion/player_duck_02.png',
  player_crash_image: '../images/game/player_motion/player_crash.png',
  background_image: '../images/game/background.png',
  ground_image: '../images/game/ground.png',
  obstacle_trash_bag_image: '../images/game/trash_bag_01.png',
  obstacle_cctv_image: '../images/game/cctv.png',
  game_over_image: './images/game/game_over.png',
});

const rascals_game_config = Object.freeze({
  canvas_width: 800,
  canvas_height: 200,
  ground_y: 156,
  initial_speed: 6,
  max_speed: 13,
  acceleration: 0.00045,
  gravity: 0.65,
  jump_velocity: -12,
  player_x: 64,
  player_width: 48,
  player_height: 56,
  duck_width: 64,
  duck_height: 42,
  score_multiplier: 0.025,
});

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
    type_key: 'trash_bag',
    image_keys: Object.freeze(['obstacle_trash_bag_image']),
    width: 42,
    height: 42,
    y_offset: 0,
    min_gap: 140,
    speed_offset: 0,
    ms_per_frame: 1000 / 60,
  }),
  Object.freeze({
    type_key: 'cctv',
    image_keys: Object.freeze(['obstacle_cctv_image']),
    width: 48,
    height: 54,
    y_offset: -18,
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
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {Object.<string, HTMLImageElement>} loaded_images
 * @returns {RascalsRunner}
 */
function create_rascals_runner(canvas, loaded_images) {
  // TODO: canvas와 로드된 이미지 객체로 RascalsRunner를 생성한다. 반환값: RascalsRunner 인스턴스.
}

/**
 * @param {string} canvas_id
 * @returns {HTMLCanvasElement}
 */
function find_canvas_by_id(canvas_id) {
  // TODO: canvas_id에 해당하는 canvas 요소를 찾고 유효성을 검사한다. 반환값: HTMLCanvasElement.
}

/**
 * @param {RascalsAssetPaths} asset_paths
 * @returns {Promise<Object.<string, HTMLImageElement>>}
 */
async function load_all_images(asset_paths) {
  // TODO: asset_paths의 모든 이미지를 병렬로 미리 로드한다. 반환값: 이미지 키와 HTMLImageElement를 담은 Promise.
}

/**
 * @param {string} image_path
 * @returns {Promise<HTMLImageElement>}
 */
function load_single_image(image_path) {
  // TODO: image_path의 이미지를 한 번만 로드한다. 반환값: 로드 완료된 HTMLImageElement를 담은 Promise.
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
  }

  /**
   * @param {AnimationConfig} animation_config
   * @returns {void}
   */
  change_animation(animation_config) {
    // TODO: 현재 애니메이션 설정을 교체하고 프레임 진행 상태를 초기화한다. 반환값 없음.
  }

  /**
   * @returns {string}
   */
  get_current_image_key() {
    // TODO: 현재 프레임 인덱스에 해당하는 이미지 키를 가져온다. 반환값: 이미지 키 문자열.
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 현재 프레임 인덱스와 누적 시간을 초기값으로 되돌린다. 반환값 없음.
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
  }

  /**
   * @returns {void}
   */
  bind_input_events() {
    // TODO: 키보드와 포인터 이벤트를 게임 조작 함수에 연결한다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  start_game() {
    // TODO: 게임 실행 상태를 켜고 requestAnimationFrame 루프를 시작한다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  restart_game() {
    // TODO: 플레이어, 배경, 장애물, 점수, 속도를 초기화하고 게임을 다시 시작한다. 반환값 없음.
  }

  /**
   * @param {number} current_time_ms
   * @returns {void}
   */
  run_game_loop(current_time_ms) {
    // TODO: 현재 시간으로 delta_ms를 계산하고 업데이트와 렌더링을 한 번 수행한다. 반환값 없음.
  }

  /**
   * @param {number} delta_ms
   * @returns {void}
   */
  update_game_state(delta_ms) {
    // TODO: 플레이어, 스테이지, 점수, 속도, 충돌 상태를 갱신한다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  draw_game_screen() {
    // TODO: canvas를 지우고 배경, 장애물, 플레이어, 점수, 게임오버 UI를 순서대로 그린다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  clear_canvas() {
    // TODO: canvas 전체 영역을 지운다. 반환값 없음.
  }

  /**
   * @param {number} delta_ms
   * @returns {void}
   */
  update_speed(delta_ms) {
    // TODO: delta_ms 기준으로 현재 속도를 증가시키되 최대 속도를 넘지 않게 한다. 반환값 없음.
  }

  /**
   * @param {number} delta_ms
   * @returns {void}
   */
  update_distance(delta_ms) {
    // TODO: 현재 속도와 delta_ms로 이동 거리를 계산하고 점수판에 반영한다. 반환값 없음.
  }

  /**
   * @returns {boolean}
   */
  has_player_collision() {
    // TODO: 플레이어 충돌 박스와 첫 번째 장애물 충돌 박스를 비교한다. 반환값: 충돌 여부.
  }

  /**
   * @returns {void}
   */
  handle_game_over() {
    // TODO: 게임오버 상태로 전환하고 플레이어 충돌 이미지와 게임오버 UI를 표시한다. 반환값 없음.
  }

  /**
   * @param {KeyboardEvent} event
   * @returns {void}
   */
  handle_key_down(event) {
    // TODO: Space, ArrowUp, ArrowDown, R 입력을 현재 게임 상태에 맞게 처리한다. 반환값 없음.
  }

  /**
   * @param {KeyboardEvent} event
   * @returns {void}
   */
  handle_key_up(event) {
    // TODO: 키 입력 해제 시 점프 유지나 숙이기 상태를 해제한다. 반환값 없음.
  }

  /**
   * @param {PointerEvent} event
   * @returns {void}
   */
  handle_pointer_down(event) {
    // TODO: 모바일 터치나 마우스 클릭으로 시작, 점프, 재시작을 처리한다. 반환값 없음.
  }

  /**
   * @param {PointerEvent} event
   * @returns {void}
   */
  handle_pointer_up(event) {
    // TODO: 포인터 입력이 끝나면 필요한 입력 상태를 해제한다. 반환값 없음.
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
    this.y = rascals_game_config.ground_y - rascals_game_config.player_height;
    this.width = rascals_game_config.player_width;
    this.height = rascals_game_config.player_height;
    this.ground_y = rascals_game_config.ground_y;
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
  }

  /**
   * @returns {void}
   */
  start_jump() {
    // TODO: 바닥에 있을 때 점프 속도를 설정하고 점프 상태로 전환한다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  end_jump() {
    // TODO: 점프 유지 입력을 해제하고 상승 중인 점프 속도를 조정한다. 반환값 없음.
  }

  /**
   * @param {boolean} is_ducking
   * @returns {void}
   */
  set_ducking(is_ducking) {
    // TODO: 숙이기 상태에 따라 플레이어 크기와 애니메이션을 변경한다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  set_crashed() {
    // TODO: 충돌 상태로 전환하고 crash 이미지를 사용하도록 설정한다. 반환값 없음.
  }

  /**
   * @param {number} delta_ms
   * @returns {void}
   */
  update_vertical_position(delta_ms) {
    // TODO: 중력과 점프 속도를 적용해 플레이어 y좌표를 갱신한다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  update_animation_state() {
    // TODO: running, jumping, ducking, crashed 중 현재 상태에 맞는 애니메이션을 선택한다. 반환값 없음.
  }

  /**
   * @returns {string}
   */
  get_current_image_key() {
    // TODO: 현재 플레이어 상태와 프레임 인덱스에 맞는 이미지 키를 가져온다. 반환값: 이미지 키 문자열.
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: 현재 이미지 키에 해당하는 이미지를 플레이어 좌표에 그린다. 반환값 없음.
  }

  /**
   * @returns {CollisionBox}
   */
  get_collision_box() {
    // TODO: 현재 자세에 맞는 충돌 판정용 사각형을 계산한다. 반환값: CollisionBox 객체.
  }

  /**
   * @returns {boolean}
   */
  is_on_ground() {
    // TODO: 플레이어가 바닥에 닿아 있는지 검사한다. 반환값: 바닥 접촉 여부.
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 위치, 점프, 숙이기, 충돌, 애니메이션 상태를 초기값으로 되돌린다. 반환값 없음.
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
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: 배경, 지면, 장애물을 순서대로 그린다. 반환값 없음.
  }

  /**
   * @param {number} speed
   * @param {number} distance
   * @returns {void}
   */
  add_obstacle_if_needed(speed, distance) {
    // TODO: 마지막 장애물 간격과 속도를 기준으로 새 장애물을 생성한다. 반환값 없음.
  }

  /**
   * @param {number} delta_ms
   * @param {number} speed
   * @returns {void}
   */
  update_obstacles(delta_ms, speed) {
    // TODO: 모든 장애물의 위치와 프레임을 갱신한다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  remove_off_screen_obstacles() {
    // TODO: 화면 밖으로 나간 장애물을 obstacles 배열에서 제거한다. 반환값 없음.
  }

  /**
   * @returns {Obstacle}
   */
  get_first_obstacle() {
    // TODO: 충돌 검사 대상이 되는 가장 앞 장애물을 가져온다. 반환값: Obstacle 인스턴스.
  }

  /**
   * @returns {ObstacleConfig}
   */
  get_random_obstacle_config() {
    // TODO: 현재 난이도에 사용할 장애물 설정을 선택한다. 반환값: ObstacleConfig 객체.
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 배경, 지면, 장애물 배열과 생성 타이머를 초기화한다. 반환값 없음.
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
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: background_image를 canvas 너비에 맞춰 반복해서 그린다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 배경 스크롤 위치를 초기값으로 되돌린다. 반환값 없음.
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
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: ground_image를 끊김 없이 반복해서 그린다. 반환값 없음.
  }

  /**
   * @returns {void}
   */
  reset() {
    // TODO: 지면 스크롤 위치를 초기값으로 되돌린다. 반환값 없음.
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
    this.y = rascals_game_config.ground_y - obstacle_config.height + obstacle_config.y_offset;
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
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: 현재 장애물 이미지 키에 해당하는 이미지를 장애물 좌표에 그린다. 반환값 없음.
  }

  /**
   * @returns {CollisionBox}
   */
  get_collision_box() {
    // TODO: 장애물의 충돌 판정용 사각형을 계산한다. 반환값: CollisionBox 객체.
  }

  /**
   * @returns {boolean}
   */
  is_off_screen() {
    // TODO: 장애물이 canvas 왼쪽 밖으로 완전히 나갔는지 확인한다. 반환값: 화면 밖 여부.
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
  update(distance_ran) {
    // TODO: 이동 거리를 점수로 변환하고 최고 점수를 갱신한다. 반환값 없음.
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
  }

  /**
   * @returns {void}
   */
  hide() {
    // TODO: 게임오버 패널을 숨김 상태로 바꾼다. 반환값 없음.
  }

  /**
   * @param {CanvasRenderingContext2D} ctx
   * @returns {void}
   */
  draw(ctx) {
    // TODO: 표시 상태일 때 game_over_image를 canvas 중앙에 그린다. 반환값 없음.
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
  }

  /**
   * @param {RascalPlayer} player
   * @param {Obstacle} obstacle
   * @returns {boolean}
   */
  static has_player_obstacle_collision(player, obstacle) {
    // TODO: player와 obstacle의 충돌 박스를 가져와 충돌 여부를 검사한다. 반환값: 충돌 여부.
  }
}
